import mongoose from "mongoose"; 

 const userSchema  = new mongoose.Schema({
    Name : {
        type : String,
        required : true
    },
    Email : {
        type : String , 
        required : true
    },
    Password : {
         type : String,
         required : true
    },
    Mobile : {
         type : Number,
         required : true,
    },
    Role : {
         type : String,
         required : true
    },
    ProfilePic : {
        type : String   
    },
    
});

    export default mongoose.model("User" , userSchema);