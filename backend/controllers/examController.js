const Exam = require("../models/Exam");
const Question = require("../models/Question");
const Result = require("../models/Result");



// GET ALL EXAMS

exports.getExams = async(req,res)=>{

try{


const exams =
await Exam.find()

.populate(
"subject",
"name code"
)

.populate(
"teacher",
"name email"
)

.sort({
createdAt:-1
});



res.json({

success:true,

exams

});


}
catch(error){

res.status(500).json({

message:error.message

});

}

};





// CREATE EXAM

exports.createExam = async(req,res)=>{


try{


const exam = await Exam.create({

  title: req.body.title,

  description: req.body.description,

  subject: req.body.subject,

  teacher: req.user._id,

  duration: req.body.duration,

  startDate: req.body.startDate,

  endDate: req.body.endDate

});


res.status(201).json({

success:true,

message:"Exam created successfully",

exam

});


}
catch(error){

res.status(500).json({

message:error.message

});

}


};





// UPDATE EXAM


exports.updateExam = async (req, res) => {

  try {

    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: "Exam not found",
      });
    }

    console.log("Incoming Data");
    console.log(req.body);

    Object.assign(exam, req.body);

    await exam.save();

    console.log("Saved Exam");
    console.log(exam);

    res.json({
      success: true,
      message: "Exam updated",
      exam,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};





// DELETE EXAM

exports.deleteExam = async (req, res) => {
  try {

    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    // Delete all questions
    await Question.deleteMany({
      exam: exam._id,
    });

    // Delete all student results
    await Result.deleteMany({
      exam: exam._id,
    });

    // Delete the exam
    await exam.deleteOne();

    res.json({
      success: true,
      message: "Exam deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// GET PUBLISHED EXAMS

exports.getPublishedExams = async (req, res) => {

  try {

    const now = new Date();

    const exams = await Exam.find({
      status: "published",
      startDate: { $lte: now },
      endDate: { $gte: now },
    })
      .populate("subject", "name")
      .populate("teacher", "name")
      .sort({ startDate: 1 });

    res.json({
      success: true,
      exams,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ======================================
// STUDENT - GET ALL PUBLISHED EXAMS
// ======================================

exports.getStudentExams = async (req, res) => {
  try {
    const allExams = await Exam.find();

    console.log("ALL EXAMS:");
    console.log(allExams);

    const published = await Exam.find({
      status: "published",
    });

    console.log("PUBLISHED:");
    console.log(published);

    res.json({
      success: true,
      exams: published,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
