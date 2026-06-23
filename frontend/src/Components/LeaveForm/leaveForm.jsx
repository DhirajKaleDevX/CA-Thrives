
    import { useState } from "react";
    import "./leaveuser.css"
    import axios from "axios"

    import toast from "react-hot-toast";

    const LeaveForm = ({closeModel}) =>  {
        const users = {
            userId : "",
            name : "", 
            category : "" , 
            leaveType : "", 
            startDate : "",
            endDate : "",
            reason : ""
        }
        const [user,setUser] = useState(users);
        const inputHandler = (e) => {
            const { name , value} = e.target;
                setUser({...user,
                [name] : value
            
            });        
        }

            const logedInUser = JSON.parse(
            localStorage.getItem("user")
        );


        const leaveData = {
              userId : logedInUser._id,
              name : logedInUser.Name,
              category : user.category,
              leaveType : user.leaveType,
              startDate : user.startDate,
              endDate : user.endDate,
              reason : user.reason
        }
        const submitForm = async(e) => {
            e.preventDefault();
            const url = "http://localhost:8000/leaveapi/createLeave";
             
            await axios.post(url,leaveData)
            .then((response) => {

                console.log(response);
                toast.success(response.data.msg, {position : "top-right"});
                closeModel();
                     
            })
            .catch((error) => {
                console.log(error);
                toast.error( "Failed Please Fill All Fields",{position : "top-right"})
            })
        }
        return(
            <>
            <div className="Leave">
            <form className="LeaveForm" onSubmit={submitForm}> 
                <h3>Leave Form </h3>
                <p>Submit a new leave request</p>   
            
                <div className="leave-inputgroups">
                    <label htmlFor="category">Category   </label>
                    <input type="text" name="category" onChange={inputHandler} id="category" placeholder=" Enter Category " autoComplete="off" />   
                </div>
                <div className="leave-inputgroups">
                    
                    <label htmlFor="leaveType">LeaveType  </label> 
                    <select 
                       type="text" 
                       name="leaveType" 
                       onChange={inputHandler} 
                       id="leaveType" 
                       placeholder=" Enter Leave Type" 
                       autoComplete="off" >
                         <option value="sick">Sick</option>
                         <option value="casual">Casual</option>
                         <option value="Paid">Paid</option>
                         <option value="Unpaid">Unpaid</option>
                       </select>
                </div>
                <div className="leave-inputgroups">
                    
                    <label htmlFor="startDate">Start Date  </label> 
                    <input type="date" name="startDate" onChange={inputHandler} id="startDate" autoComplete="off" />  
                </div>
                <div className="leave-inputgroups">
                    
                    <label htmlFor="endDate">End aDate  </label> 
                    <input type="date" name="endDate" onChange={inputHandler} id="endDate" autoComplete="off" />  
                </div>
                <div className="leave-inputgroups">
                    
                    <label htmlFor="reason">Reason</label> 
                    <input type="textarea" name="reason" onChange={inputHandler} id="reason"  placeholder="Enter Reason For Leave " autoComplete="off" />  
                </div>
                <div className="leave-inputgroups">
                    <button type="submit" > Apply Leave </button>
                </div>
            </form>
            </div>
            </>
        )
    }

    export default LeaveForm;