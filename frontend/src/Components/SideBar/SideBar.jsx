import React from "react";
import { Link } from "react-router-dom";
import "./SideBar.css";
const SideBar = () => {
    const user = JSON.parse(
        localStorage.getItem("user")
    );
    return(
        <>
         <div className="sidebar">
                   <Link><i className="fa-solid fa-chart-column"></i> Dashboard</Link>
                   <Link><i className="fa-solid fa-hexagon-nodes"></i> Learn Management</Link>
                   {
                     user?.Role === "Admin" || user.Role === "admin" && (
                         <Link id="usermanagement" to={"/user"}>
                         <i className="fa-solid fa-user-gear"></i> 
                         User Management</Link>
                     )
                   }
                   <Link to={"/Attendence"}><i className="fa-regular fa-clock"></i> Attendence</Link>
                   <Link to={"/Clients"}><i className="fa-solid fa-user-group"></i> Clients</Link>
                   <Link><i className="fa-solid fa-diagram-project"></i> Tasks</Link>
                   <Link><i className="fa-regular fa-file-lines"></i> Documents</Link>
                   <Link><i className="fa-solid fa-calculator"></i> GST Compilance</Link>
                   <Link><i className="fa-solid fa-scale-balanced"></i> ROC & Audit</Link>
                   <Link><i className="fa-solid fa-envelope"></i> Notice</Link>
                   <Link><i className="fa-regular fa-calendar-days"></i> Calender</Link>
                   <Link><i className="fa-solid fa-credit-card"></i> Billing</Link>
                   <Link><i className="fa-regular fa-message"></i> Team Chat</Link>
                   <Link><i className="fa-brands fa-whmcs"></i> Services</Link>
                   <Link><i className="fa-solid fa-web-awesome"></i> My Subscription</Link>
                   <Link><i className="fa-solid fa-mobile-screen-button"></i> Mobile App</Link>
                   <Link><i className="fa-regular fa-life-ring"></i> Help</Link>
                   <Link><i className="fa-solid fa-gear"></i> Setting</Link>
                 </div>
        </>
    );
}

     export default SideBar;