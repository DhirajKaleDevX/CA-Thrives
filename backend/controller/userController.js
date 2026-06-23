import User from "../models/userModel.js";
import Attendence from "../models/attendenceModel.js";

export const create = async(  req , res) => {
    try {
      
         const userData = new User({
              ...req.body,
              ProfilePic : req.file ? req.file.filename : ""
         });
         if(!userData) {
            return res.status(404).json({msg  : "User Data Not Found !"});
         }

         const saveData = await userData.save();
         res.status(200).json({
            msg : "User Created Successfully"
         });
    } 
    catch  (error) {
            res.status(500).json({error  : error});
    }
}
export const find = async(req,res) => {
    try{
         const userData = await User.find();
          if(!userData) {
            return res.status(404).json({msg  : "User Data Not Found !"});
         }
         res.status(200).json(userData);
    }
    catch  (error) {
          res.status(500).json({error : error});
    }
}
export const findOne = async(req,res) => {
     try{
        const id = req.params.id
         const userData = await User.findById(id)
         if(!userData) {
            res.status(404).json({msg : "User Not Found !"});
         }
         res.status(200).json(userData);
     }
     catch (error) {
           res.status(500).json({error : error});
     }
}
export const update = async(req,res) => { 
    try{
        const id = req.params.id;
      const userData = await User.findById(id)
      if(!userData){
        res.status(401).json({msg : "User Not Found !"});
      }
      const userExist = await User.findByIdAndUpdate(
        id,
        req.body,
        {new : true}
      )
      
       res.status(200).json({
         msg : "User Updated Successfully"
       });
    }
    catch  (error) {
       res.status(500).json({error : error});
    }
}
   export const updateMany = async(req,res) => {
     try{
            const userData = await User.updateMany(
        {Name: req.body.Name},
        {Email : req.body.Email}
    )
    res.status(200).json(userData);
     }
     catch  (error) {
        res.status(500).json({error : error});
     }
   }
   export const deleteOne = async(req,res) => {
      try{
        const id = req.params.id;
           const userData = await User.findById(id);
           if(!userData) {
            res.status(404).json({msg : "User Not Found !"});
           }
           await User.findByIdAndDelete(id)
           res.status(200).json({msg : 'Deleted Successfully'});
      }
      catch (error)  {
           res.status(500).json({error : error});
      }
   }
   export const auth = async(req,res) => {
       console.log(req.body);
       try{
           const {Email , Password} = req.body;
           const user = await User.findOne({Email});
           if(!user){
             return res.status(404).json({
               msg : "User Not Exist "
             });
           }
           if( user.Password !== Password ){
            return res.status(400).json({
               msg : "Invalid Password !"
            });
           }
            console.log("before create");
         
           console.log("after create");
           res.status(200).json({
            msg : "Login Successfull",
            user: {
               _id : user._id ,
               Name : user.Name,
               Email : user.Email,
               Mobile : user.Mobile, 
               Role : user.Role,
               ProfilePic : user.ProfilePic
            },
         
           });
       }
       catch(error){
           res.status(500).json({error : error});
       }
   }

   export const attendence = async(req,res) => {
     try{
       const userData = await Attendence.find();
       res.status(200).json(userData);
     }
     catch(error){
          res.status(500).json({error : error});
     }
   
   }

   export const  checkedIn = async(req,res) =>{
      try {
              console.log("PARAM ID :", req.params.id);
              await Attendence.create({
            userId:  req.params.id,
            checkedIn : new Date()
           })
           res.status(200).json({msg : "Checked In"});
      }  
      catch(error)  {
           res.status(500).json({message : error.message})
      }
   }