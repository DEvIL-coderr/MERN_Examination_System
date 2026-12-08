const mongoose = require("mongoose");


const subjectSchema = new mongoose.Schema(
{

    name:{

        type:String,

        required:true,

        trim:true

    },


    code:{

        type:String,

        required:true,

        unique:true,

        uppercase:true

    },


    description:{

        type:String,

        default:""

    },


    teacher:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    }


},
{
    timestamps:true
}
);


module.exports = mongoose.model(
    "Subject",
    subjectSchema
);