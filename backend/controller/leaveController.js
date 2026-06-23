import Leave from "../models/leavesModel.js";


   export const createLeave = async(req,res) => {
    try{

         const existingleave = await Leave.findOne({
            userId :  req.body.userId,
             startDate :  req.body.startDate,
              endDate : req.body.endDate
         })

          if(existingleave) {
           return  res.status(400).json(
            {msg : "Leave Already Exist"}
          );
          }
           const leaveData = new Leave({
             ...req.body
           });

           await leaveData.save();
           res.status(200).json({
            msg : "Request Sent",
            leaveData
           });
    }
    catch(error){
        res.status(500).json({Message :  error.Message })
    }
   }


   export const getAllLeaves = async(req,res) => {
    try {
            const leaveData = await Leave.find();
            res.status(200).json({
              msg : "Data Fetched" ,
              leaveData
            });
    }
    catch(error){
      res.status(500).json({message : error.message});
    }
   }

   export const myleaves = async(req,res) => {
    try {
        const leaveData = await Leave.find({
          userId : req.params.id
        })
        res.status(200).json({
          msg : "Fetch SuccessFull",
          leaveData
        })
    }
    catch(error) {
      res.status(200).json({message : error.message})
    }
   }

   export const approve = async(req,res) => {
    try {
        const leaveData = await Leave.findByIdAndUpdate(
               req.params.id,
             {status : "approverd"},
             res.status(200).json({
              msg :"Leave Approved"
            })
  
        )
    }
    catch(error) {
      res.status(500).json({message : error.message})
    }
   }
      export const declined = async(req,res) => {
    try {
        const leaveData = await Leave.findByIdAndUpdate(
               req.params.id,
             {status : "Declined"},
             res.status(200).json({
              msg :"Leave declined"
            })
  
        )
    }
    catch(error){
      res.status(500).json({message : error.message})
    }
  }