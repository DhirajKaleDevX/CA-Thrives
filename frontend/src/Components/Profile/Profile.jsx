import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NavBar from "../Navbar/NavBar";
import "./Profile.css"
import DropDown from "../dropDown/DropDown";

const Profile = () => {
    const [user,setUser] = useState(null);

    
    useEffect(() => {
        const data = JSON.parse(
            localStorage.getItem("user")
        );
        setUser(data);
    },[])
    return (
        <>
        <NavBar />
          <div className="profileLayout">
               <div className="description">
                   <div className="back-arrow">
                      <Link to={"/user"}><i className="fa-solid fa-arrow-left"></i></Link>
                   </div>
                   <div className="title">
                     <h3>Profile</h3>
                     <p>View your account information </p>
                   </div>
              </div>
              <div className="main-content">
                  <div className="user-data">
                     <p id="data-heading">Account Details</p>
                     <div className="dropdown">
                         <DropDown />
                       <div className="userName">
                     <h3>{user?.Name}</h3>
                     <p id="user-role"><i class="fa-solid fa-user-tie"></i>{user?.Role}</p>
                       </div>
                     </div>
                     <hr />
                     <h4>Name</h4>
                     <p >{user?.Name}</p>
                     <hr />
                     <h4>Email</h4>
                     <p>{user?.Email}</p>
                      <hr />
                      <h4>Mobile</h4>
                     <p>{user?.Mobile}</p>
        
                    
                  </div>
              </div>
          </div>
        </>
    );
}
 export default Profile;