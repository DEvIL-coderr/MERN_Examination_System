const Subject = require("../models/Subject");


// ===============================
// GET ALL SUBJECTS
// ===============================

exports.getSubjects = async(req,res)=>{

    try{


        const subjects = await Subject.find()
        .populate(
            "teacher",
            "name email"
        )
        .sort({
            createdAt:-1
        });



        res.json({

            success:true,

            subjects

        });



    }
    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};





// ===============================
// CREATE SUBJECT
// ===============================

exports.createSubject = async(req,res)=>{


try{


const {
    name,
    code,
    description,
    teacher
}=req.body;



const existing =
await Subject.findOne({code});


if(existing){

return res.status(400).json({

message:"Subject code already exists"

});

}



const subject =
await Subject.create({

name,
code,
description,
teacher

});



res.status(201).json({

success:true,

message:"Subject created successfully",

subject

});



}
catch(error){


res.status(500).json({

success:false,

message:error.message

});


}


};





// ===============================
// UPDATE SUBJECT
// ===============================


exports.updateSubject = async(req,res)=>{


try{


const subject =
await Subject.findById(
req.params.id
);



if(!subject){

return res.status(404).json({

message:"Subject not found"

});

}



subject.name =
req.body.name || subject.name;


subject.code =
req.body.code || subject.code;


subject.description =
req.body.description || subject.description;


subject.teacher =
req.body.teacher || subject.teacher;



await subject.save();



res.json({

success:true,

message:"Subject updated successfully",

subject

});



}
catch(error){

res.status(500).json({

message:error.message

});


}


};





// ===============================
// DELETE SUBJECT
// ===============================


exports.deleteSubject = async(req,res)=>{


try{


const subject =
await Subject.findById(
req.params.id
);



if(!subject){

return res.status(404).json({

message:"Subject not found"

});

}



await subject.deleteOne();



res.json({

success:true,

message:"Subject deleted successfully"

});



}
catch(error){

res.status(500).json({

message:error.message

});

}


};