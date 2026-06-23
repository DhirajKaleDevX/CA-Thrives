import React, { useEffect, useState } from "react";
import axios from "axios";
import "./attendenceTable.css"
const AttendenceTable  = () => {

    const [userLogs , setUserLogs] = useState([]);
    const getData = async () => {
        const response = await axios.get("http://localhost:8000/api/attendence");
        console.log(response.data);
        setUserLogs(response.data);
        console.log(userLogs);
    }
    useEffect(() => {
       getData();
    },[]);

    const User = JSON.parse(
        localStorage.getItem("user")
    );

    

    const [getUser , setGetUser] = useState([]);
    const fetchData = async() => {
        const response = await axios.get("http://localhost:8000/api/find");
        setGetUser(response.data);
    }

    const userAttendence = userLogs.filter(
        (item) => {
           return   item.userId === User._id
        })

    const latestcheckedIn = userAttendence[userAttendence.length-1];
    useEffect(() => {
        fetchData();
    },[]);
    return (
        <>
        <div className="Attendence-tavle">
            <table>
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Working Hours</th>
                        <th>Stats</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        getUser.map((prevUser) => {
                            const attendence = userLogs.find(
                                (logs) =>   
                                logs.userId === prevUser._id
                                );      
                               return <tr key={prevUser._id}>
                        <td>
                            <div className="userdetails">
                                <div className="profilepic">
                                    <img src={`http://localhost:8000/uploads/${prevUser?.ProfilePic}`} alt="profile" />
                                </div>
                                <div className="userInfo">
                                    <p id="Name">{prevUser.Name}</p>
                                    <p><i className="fa-regular fa-envelope"></i>{prevUser.Email}</p>
                                </div>
                            </div>
                        </td>
                        <td>
                            <p id="checkIn-time">{ latestcheckedIn ? new Date(latestcheckedIn.checkedIn).toLocaleTimeString() : "_"}</p>
                        </td>
                        <td>
                            <p id="checkout">_</p>
                        </td>
                        <td>
                            <p id="workingHours">
                              _
                            </p>
                        </td>
                        <td>
                            <p id="status">Working</p>
                        </td>
                        <td>
                            <i id="attendence-edit" className="fa-regular fa-pen-to-square"></i>
                        </td>
                    </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
        </>
    );
}

     export default AttendenceTable;