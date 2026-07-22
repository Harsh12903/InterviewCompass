const mongoose=require('mongoose')
const {Schema}=mongoose;
const technicalQuestionsSchema=new Schema({
    question:{
        type:String,
        required:[true,"Technical question is required"]
    },
    intention:{
        type:String,
        required:[true,"Intention is required"]
    },
    answer:{
        type:String,
        required:[true,"Answer is required"]
    }
},{_id:false})

const behaviorQuestionsSchema=new Schema({
    question:{
        type:String,
        required:[true,"Behaviour question is required"]
    },
    intention:{
        type:String,
        required:[true,"Intention is required"]
    },
    answer:{
        type:String,
        required:[true,"Answer is required"]
    }
},{_id:false})
const skillgapsSchema=new Schema({
    skill:{
        type:String,
        required:[true,"Skill is required"]
    },
    severity:{
        type:String,
        enum:['low','medium','high'],
        required:[true,"Severity is required"]
    }
},{_id:false})

const preparationplanSchema=new Schema({
    day:{
        type:Number,
        required:[true,"Day is required"]
    },
    focus:{
        type:String,
        required:[true,"Focus is required"]
    },
    tasks:[{
        type:String,
        required:[true,"Task is required"]
    }]
})

const interviewschema=new Schema({
    jobDescription:{
        type:String,
        required:[true,"Job description is required" ]
    },
    resume:{
        type:String
    },
    selfDescription:{
        type:String
    },
    matchScore:{
        type:Number,
        min:0,
        max:100,
    },
    technicalQuestions:[technicalQuestionsSchema],
    behavioralQuestions:[behaviorQuestionsSchema],
    skillGaps:[skillgapsSchema],
    preparationPlan:[preparationplanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    title:{
        type:String,
        required:[true,"Title is required"]
    }
},{
    timestamps:true
})
const interviewReportModel=mongoose.model("InterviewReport",interviewschema)
module.exports=interviewReportModel