import axios from "axios";
import React from "react";
import { useState , useEffect } from "react";
import "../LeaveRequestTable/leaverequesttable.css"
import toast from "react-hot-toast";
import "./monthlySummary.css";
const MonthlySummary  = () => {
    const [user , setUser] = useState([]);
    const [leaveData, setLeaveData] = useState({});

      const User = JSON.parse(
        localStorage.getItem("user")
    );
     
    const fetchleave = async() => {
        try{
            const response = await axios.get(`http://localhost:8000/summary/monthlySummary/${User._id}`);
            setLeaveData(response.data);
        }

       
        catch(error) {
            toast.error("Something Went Wrong");
        }
    }
     useEffect(() => {
             fetchleave();
        },[])
    const fetchData = async() => {
        try{
          const response = await axios.get(
            "http://localhost:8000/api/find"
          )
          setUser(response.data);
        }
        catch(error) {
            res.status(500).json({message : error.message})
        }
    }
    const getleaveData = async() => {
       try{
            set
       }
       catch(error) {
        res.status(500).json({message : error.message})
       }
    }
    useEffect(() => {
        fetchData();
    },[]);

    return (
        <>
        <div className="leaveRequestTable-content">
             <div className="month-data">
                         <div className="month-inputs">
                <select name="month-input" id="month-input">
                    <option value="June">June</option>
                    <option value="July">July</option>
                    <option value="August">August</option>
                    <option value="September">September</option>
                </select>
               </div>
              <div className="workingDays">
                 <p id="workingDays">Working Days </p>: <p id="workingNo">{leaveData.workingDays}</p>
              </div>
             </div>
            <table>
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Present</th>
                        <th>Half Day</th>
                        <th>Paid Leave</th>
                        <th>Unpaid Leave</th>
                        <th>Absent</th>
                        <th>Total Hours</th>
                        <th>Attendence</th>
                
                    </tr>
                </thead>
                <tbody>
                    {
                        user.map((prevuser) => {
                           return  <tr key={prevuser._id}>
                                <td>
                                       <div className="emp-profile">
                                        <img src={`http://localhost:8000/uploads/${prevuser?.ProfilePic}`} alt="profile" />
                                        <div className="emp-infos">
                                            <p id="emp-name">{prevuser.Name}</p>
                                           <p id="emp-email"><i className="fa-regular fa-envelope"></i>{prevuser.Email}</p>
                                        </div>
                                       </div>

                                </td>
                                <td><p>0</p></td>
                                <td><p>0</p></td>
                                <td>{leaveData.paidLeaves}</td>
                                <td><p>{leaveData.unpaidLeaves}</p></td>
                                <td><p>0</p></td>
                                <td><p>_</p></td>
                                <td>_</td>
                               
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
        </>
    );
}

  export default MonthlySummary;