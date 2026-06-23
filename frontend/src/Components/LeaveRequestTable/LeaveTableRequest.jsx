import axios from "axios";
import React from "react";
import { useState , useEffect } from "react";
import "./leaverequesttable.css"

const LeaveRequestTable  = () => {
    const [leaveRequests , setLeaveRequests] = useState([]);

      const User = JSON.parse(
        localStorage.getItem("user")
    );

    const fetchData = async() => {
        const url = (User.Role ==="Admin" || User.Role === "admin") ? "http://localhost:8000/leaveapi/getAllLeaves" : `http://localhost:8000/leaveapi/myleaves/${User._id}`
        const response = await axios.get(url);
        setLeaveRequests(response.data.leaveData);
    }
  const  approveapi = async(id) => {
        const response = await axios.put(`http://localhost:8000/leaveapi/approve/${id}`);
        fetchData();
  }
 
  const  declinedapi = async(id) => {
        const response = await axios.put(`http://localhost:8000/leaveapi/declined/${id}`);
        fetchData();
  }
    useEffect(() => {
        fetchData();
    },[]);
    return (
        <>
        <div className="leaveRequestTable-content">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Leave Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Reason</th>
                        <th>Status</th>
                        {
                          (User.Role === "Admin" || User.Role === "admin") && (
                            <th>Action</th>
                          )
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        leaveRequests.map((prevuser) => {
                           return  <tr key={prevuser._id}>
                                <td><p>{prevuser.name}</p></td>
                                <td><p>{prevuser.category}</p></td>
                                <td><p>{prevuser.leaveType}</p></td>
                                <td><p>{new Date (prevuser.startDate).toLocaleDateString()}</p></td>
                                <td><p>{new Date (prevuser.endDate).toLocaleDateString()}</p></td>
                                <td><p>{prevuser.reason}</p></td>
                                <td><p>{prevuser.status}</p></td>
                                 {
                          (User.Role === "Admin" || User.Role === "admin") && (
                              <td>
                                 <div className="leaverequest-actions">
                                      <p id="approved" onClick={() => {approveapi(prevuser._id)}}>
                                    <i className="fa-solid fa-check"></i>
                                </p>
                                <p id="declined" onClick={() => {declinedapi(prevuser._id)}}>
                                    <i className="fa-solid fa-x"></i>
                                </p>
                                 </div>
                              </td>
                          )
                        }
                               
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
        </>
    );
}

  export default LeaveRequestTable;