import React, { useEffect, useState } from "react";
import NavBar from "../Navbar/NavBar";
import SideBar from "../SideBar/SideBar";
import "./Attendence.css";
import axios from "axios";
import AttendenceTable from "./attendenceTable";
import LeaveForm from "../LeaveForm/leaveForm";
import LeaveRequestTable from "../LeaveRequestTable/LeaveTableRequest";
import MonthlySummary from "../MonthlySummary/MonthlySummary";

const Attendence = () => {
    const [activeTab , setActiveTab] = useState("attendence");
    const [open , setOpen] = useState(false);
    const [getUsers , setGetUsers] = useState([]);
    const [getdata , setGetData] = useState([]);
    
     const FetchData = async() => {
        const response = await axios.get("http://localhost:8000/api/attendence");
        setGetData(response.data);
        console.log(`This is getData : ${getdata}`);
     }
     
     useEffect(()=> {
        FetchData();
     },[]);

    const User = JSON.parse(
        localStorage.getItem("user")
    );
     
    const fetchData = async() => {
        const response = await axios.get("http://localhost:8000/api/find");
        setGetUsers(response.data);
    }

    useEffect(() => {
        fetchData();
    },[]);
       console.log("Logged User", User._id);
      const userAttendence = getdata.filter(
        (item) => {
          return  String(item.userId ) === String(User._id);
         
        }
         
      );
       console.log("Filtered : ",userAttendence)
      const latestCheckedIn = userAttendence[userAttendence.length-1];

    return (
        <>
        {
            console.log("User Id  : ",User._id ),
            console.log("First Attendence",getdata[0])
        }
        <NavBar />
        <div className="Attendence">
           <SideBar />
           <div className="Attendence-mainContent">
              <div className="Attendence-Header">
                <div className="Attendence-Headings">
                    <h2>Attendence Management</h2>
                    <p id="subHeading">Track And Manage Your Employee Management</p>
                </div>
                <div className="logTime">
                     <div className="greendot"></div>
                    <p id="checked">Checked In :</p>
                    <p id="checkedTime">
                    { latestCheckedIn ?  
                    new Date(latestCheckedIn.checkedIn).toLocaleTimeString() :
                     "--"}
                    </p>
                </div>
              </div>
              <div className="Attendence-bar">
               <div className="slides">
                 <p 
                   className={
                    activeTab === "attendence" ? "active" : "" } 
                    onClick={() => {
                    setActiveTab("attendence")
                    }}>
                    <i className="fa-regular fa-calendar"></i> 
                    Daily Attendence
                </p>
                 <p
                   className={
                    activeTab === "Monthly-summary" ? "active" : ""}
                    onClick={() => {
                    setActiveTab("Monthly-summary");
                    }}>
                    <i className="fa-solid fa-arrow-trend-up"></i>
                     Monthly Summary
                </p>
                 <p className={
                    activeTab === "leave" ? "active" :""} 
                    onClick={() => {
                    setActiveTab("leave");
                    }}>
                    <i className="fa-solid fa-mug-hot"></i>
                    Leave Request
                </p>
                 <p className={activeTab === "leave-type" ? "active" : ""} 
                  onClick={() => {
                  setActiveTab("leave-type");
                  }}>
                  <i className="fa-solid fa-gear"></i>
                  Leave Type
                  </p>
                  {
                    ((User.Role === "Admin") || (User.Role === "admin")) && (
                                   <p className={
                    activeTab === "Salary" ? "active" :""} 
                    onClick={() => {
                    setActiveTab("Salary");
                    }}>
                    <i className="fa-solid fa-wallet"></i>
                    Salary Data
                         </p>
                    )
                  }
               </div>

               <div className="barActions">
                <button onClick={() => {setOpen(true)}}>
                    <i className="fa-solid fa-plus"></i>Apply Leave
                </button>

               </div>
              </div>
                 
                  {
                    activeTab === "attendence" && (
                        <>
                        <div className="empInfo-cards">
                          <div className="totalStaff">
                                <div className="staffInfo">
                                    <i className    ="fa-solid fa-users"></i>
                                    <p>Total Staff</p>
                                </div>
                                <div className="staff-count">
                                    <p>{getUsers.length}</p>
                                </div>
                          </div>
                          <div className="presentToday">
                             <div className="presentInfo">
                                <i className="fa-solid fa-user-check"></i>
                               <p>Present Today</p>
                             </div>
                             <div className="present-count">
                                 <p>1</p>
                             </div>
                          </div>
                                 <div className="activeNow">
                             <div className="activeNowInfo">
                               <i className="fa-regular fa-clock"></i>
                                <p>Active Now</p>
                             </div>
                             <div className="active-count">
                                 <p>1</p>
                             </div>
                            
                             </div>
                              <div className="onLeave">
                                <div className="onLeaveInfo">
                                    <i className="fa-solid fa-mug-hot"></i>
                                    <p>On Leave</p>
                                </div>
                                <div className="leave-count">
                                    0
                                </div>
                             </div>
                             <div className="absent">
                                    <div className="absentInfo">
                                        <i className="fa-solid fa-user-xmark"></i>
                                        <p>Absent</p>
                                    </div>
                                    <div className="absent-count">
                                        0
                                    </div>
                                </div>
                                <div className="lateCheckIns">
                                    <div className="lateCheckInsInfo">
                                    <i className="fa-solid fa-triangle-exclamation"></i>
                                        <p>Late Check-ins</p>
                                    </div>
                                    <div className="lateCheckIns-count">
                                        0
                                    </div>
                                </div>  
                        </div>

                        <AttendenceTable />
                        </>

                        
                    )
                }

                     {
            activeTab === "Monthly-summary" && (
                <>
                <MonthlySummary />
                </>
            )
        }
                { 
                    activeTab === "leave" &&  (
                        <>
                           <LeaveRequestTable />
                        </>
                    )
                }
           </div>
        </div>
        {
           open && (
              <>
              <div className="userModel-overlay">
                  <div className="userModel">
                    <button onClick={() => {setOpen(false)}}><i className="fa-solid fa-x"></i></button>
                    <LeaveForm  closeModel={() =>{setOpen(false)}}/>
                  </div>
              </div>
              </>
            )
        }
    
        </>
    );
}

   export default Attendence;