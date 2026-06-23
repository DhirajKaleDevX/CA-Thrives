import Attendence from "../models/attendenceModel.js";
import Leave from "../models/leavesModel.js";


export const monthlySummary = async(req,res) => {
    try{
        const workingDays = await Attendence.countDocuments({
           userId : req.params.id
        });

        const paidLeaves = await Leave.countDocuments({
            userId : req.params.id,
            leaveType : "Paid"
        })

        const unpaidLeaves = await Leave.countDocuments({
            userId : req.params.id,
            leaveType : "Unpaid"
        })

        res.status(200).json({
            workingDays,
            paidLeaves,
            unpaidLeaves 
        })
    }
    catch (error){
        console.log(error);
    }
}