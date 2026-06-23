import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import SideBar from "../SideBar/SideBar";
import NavBar from "../Navbar/NavBar";
import "./UserDetails.css";

const UserDetails = () => {
    const [activeTab , setActiveTab] = useState("Overview");
    const { id } = useParams();
    const [User,setUser] = useState(null);
    const navigate = useNavigate();
    useEffect (() => {
        const fetchUser = async () => {
            const response = await axios.get(`http://localhost:8000/api/findOne/${id}`);
            console.log(response.data);
            setUser(response.data);
        }
        fetchUser();
    },[id]);
    return (
        <>
              <NavBar />       
              <div className="UserDetails">
                <SideBar />
                <div className="main-content">
                    <div className="user-details">
                        <div className="backArrow" onClick={ () => {
                              navigate("/user");
                            }}>
                            <i  className="fa-solid fa-arrow-left"></i>
                        </div>
                      <div className="userInfomation">
                          <div className="mainHeading">
                            <p id="mainheading">User Details</p>    
                            <p id="subheading">view and manage user information</p>
                        </div>
                        <div className="useractions">
                            <p id="add-task"><i  className="fa-solid fa-plus"></i>Assign Task</p>
                            <p id="change-role"><i  className="fa-solid fa-user-gear"></i>Change Role</p>
                            <p id="deactivate" ><i className="fa-solid fa-power-off"></i>Deactivate</p>
                            <p id="reset-password"><i  className="fa-solid fa-lock"></i>Reset Password</p>
                        </div>
                      </div>
                    </div>
                    <div className="userData">
                        <div className="main-user">
                             <div className="user-card">
                               <div className="card-img">
                                    <img 
                                src={`http://localhost:8000/uploads/${User?.ProfilePic}`}
                                 alt="ProfilePic"
                                />
                               </div>
                               <div className="cardUser-info">
                                 <p id="cardUser-name">{User?.Name}</p>
                                 <p id="cardUser-email"><i className="fa-regular fa-envelope"></i>{User?.Email}</p>
                                 <p id="cardUser-mobile"><i className="fa-solid fa-phone"></i>{User?.Mobile}</p>
                                 <div className="userExtraInfo">
                                    <p id="userRole"><i className="fa-solid fa-shield"></i>{User?.Role}</p>
                                    <p id="userStatus"><i className="fa-regular fa-circle-check"></i>ACTIVE</p>
                                 </div>
                               </div>
                            
                              <div className="userlogs">
                                <div className="logdata">    
                                  <p className="dataHeading"><i className="fa-regular fa-calendar"></i></p>
                                   <p className="dataHeading">Joined</p>
                                   <p className="maindata">13 Apr 2026</p>
                                </div>
                                <div className="logdata">
                                    <p className="dataHeading"><i className="fa-regular fa-clock"></i></p>
                                    <p className="dataHeading">Last Login</p>
                                    <p className="maindata">20 Apr 2026</p>
                                </div>
                                <div className="logdata">
                                    <p className="dataHeading"><i className="fa-solid fa-user-tie"></i></p>
                                  
                                    <p className="dataHeading">Role</p>
                                    <p className="maindata">{User?.Role}</p>
                                </div>
                              </div>
                            
                             </div>
                             <div className="user-history">
                            <p className={`history-heading ${activeTab === "Overview" ? "active" : "" }`}
                              onClick={ () => {
                                setActiveTab("Overview");
                             }}
                             ><i className="fa-regular fa-user"></i>Overview
                            </p>
                            <p className={`history-heading ${activeTab === "Task" ? "active" : ""}`}
                               onClick={() => {
                                setActiveTab("Task");
                               }}
                              ><i className="fa-solid fa-clipboard-list"></i>Task History
                            </p>
                            <p className={`history-heading ${activeTab === "Attendence" ? "active" : ""}`}
                              onClick={() => {
                                setActiveTab("Attendence");
                              }}
                              ><i className="fa-regular fa-calendar"></i>Attendence
                            </p>
                            <p className={`history-heading ${activeTab === "Permissions" ? "active" : ""}`}
                               onClick={() => {
                                setActiveTab("Permissions");
                               }}
                               ><i className="fa-solid fa-shield"></i>Permissions
                            </p>
                            <p className={`history-heading ${activeTab === "Notes" ? "active" : ""}`} 
                              onClick={() => {
                                setActiveTab("Notes");
                              }}
                             ><i className="fa-regular fa-note-sticky"></i>Notes
                            </p>
                             </div>
                             <div className="task-updates">
                                
                                <div className="task-operation1">
                                   <div className="task1-info">
                                    <i className="fa-solid fa-clipboard-list"></i>
                                    <p>Total Tasks</p>
                                   </div>   
                                   <div className="task1-no">
                                    3
                                   </div>
                                </div>

                                  <div className="task-operation2">
                                   <div className="task2-info">
                                    <i className="fa-regular fa-circle-check"></i>
                                    <p>Completed</p>
                                   </div>   
                                   <div className="task2-no">
                                    3
                                   </div>
                                </div>

                                   <div className="task-operation3">
                                   <div className="task3-info">
                                    <i className="fa-solid fa-circle-exclamation"></i>
                                    <p>Overdue</p>
                                   </div>       
                                   <div className="task3-no">
                                    0
                                   </div>
                                </div>

                                  <div className="task-operation4">
                                   <div className="task4-info">
                                   <i className="fa-solid fa-arrow-trend-up"></i>
                                    <p>On Time</p>
                                   </div>   
                                   <div className="task4-no">
                                    100%
                                   </div>
                                </div>
                             </div>
                        </div>
                        <div className="main-activity">
                            <div className="recent-activity">
                            <h3>Recent Activity</h3>
                            <div className="task-completed">
                                       <div className="taskLogo">
                                 <i className="fa-solid fa-clipboard-list"></i>
                               </div>
                               <div className="tasks">
                                <p className="taskHeading">Task Assigned</p>
                                <p className="taskSubHeading">GST Report Submit</p>
                                <p className="taskSubHeading">5 Apr 2026</p>
                                </div>
                            </div>
                            <div className="task-assigned">
                               <div className="taskLogo">
                                 <i className="fa-solid fa-clipboard-list"></i>
                               </div>
                               <div className="tasks">
                                <p className="taskHeading">Task Completed</p>
                                <p className="taskSubHeading">GST Report Submitted</p>
                                <p className="taskSubHeading">15 Apr 2026</p>
                                </div>
                            </div>
                        </div>
                        </div>      
                    </div>
                </div>
              </div>
        </>
    );
}

  export default UserDetails;