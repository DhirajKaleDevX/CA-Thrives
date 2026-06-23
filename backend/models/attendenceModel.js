import mongoose from "mongoose";

const attemndenceSchema  = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref  : "User",
        required : true,
    },
    checkedIn :{
        type : Date,
        default : Date.now  ,
    },
    chekcedOut : {
        type : Date
    },
    status : {
        type : String,
        default : "Working"
    }
});

export default mongoose.model("Attendence" , attemndenceSchema);