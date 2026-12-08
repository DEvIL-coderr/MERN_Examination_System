const express = require("express");

const router = express.Router();


const {
getExams,
getPublishedExams,
getStudentExams,
createExam,
updateExam,
deleteExam

}=require("../controllers/examController");


const {

protect,

authorize

}=require("../middleware/authMiddleware");




// Teacher/Admin view exams

router.get(

"/",

protect,

getExams

);



// Student view published exams
router.get(

"/published",

protect,

authorize("student"),

getPublishedExams

);

// Student - View all published exams

router.get(

"/student",

protect,

authorize("student"),

getStudentExams

);




// Teacher create exam

router.post(

"/",

protect,

authorize("teacher"),

createExam

);




// Update

router.put(

"/:id",

protect,

authorize("teacher"),

updateExam

);




// Delete

router.delete(

"/:id",

protect,

authorize("teacher"),

deleteExam

);



module.exports=router;