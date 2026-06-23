import mongoose from "mongoose";

const  leaveSchema = new mongoose.Schema({
    userId : {
          type : mongoose.Schema.Types.ObjectId,
          ref  : "User",
          required : true
    },

    name : {
        type : String,
        required :true
    },

    category : {
        type : String,
        required : true
    },

    leaveType : {
        type : String,
        required : true
    },

    startDate : {
        type : Date,
        required : true
    },
    endDate : {
        type : Date ,
        required : true
    },
    reason : {
        type : String,
        required : true
    },
    status : {
         type : String,
         default : "Pending"
    }
});


   export default mongoose.model("Leave" , leaveSchema);