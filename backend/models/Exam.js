const mongoose = require("mongoose");


const examSchema = new mongoose.Schema(

{

    title:{

        type:String,

        required:true

    },


    description:{

        type:String,

        default:""

    },


    subject:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Subject",

        required:true

    },


    teacher:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true

    },


    duration:{

        type:Number,

        required:true

    },


    totalMarks:{

        type:Number,

        default:0

    },


    status:{

        type:String,

        enum:[
            "draft",
            "published",
            "completed"
        ],

        default:"draft"

    },


    startDate:{

        type:Date

    },


    endDate:{

        type:Date

    }


},

{
    timestamps:true
}

);


module.exports =
mongoose.model("Exam", examSchema);