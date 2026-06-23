import React, { useEffect, useState }  from "react";
import { Link, useNavigate } from "react-router-dom"
import "./NavBar.css"
import DropDown from "../dropDown/DropDown";
import axios from "axios";
import toast from "react-hot-toast";

const NavBar = () => {

    const [open , setOpen] = useState(false);
    const navigate = useNavigate();
   
    const user = JSON.parse(
        localStorage.getItem("user")
    );
         
        const logout = () => {
            localStorage.removeItem("user");
             localStorage.removeItem("user");
            setOpen(false);
            navigate("/");
        }
    
      const checkedIn  = async(id) => {
          try{
               const response =  await axios.post(`http://localhost:8000/api/checkedIn/${id}`);
              toast.success(response.data.msg , {position : "bottom-right"});
          }
          catch(error) {
              toast.error("CheckedIn Failed")
          }
      }
     
    return (
            <>
                    <div className="NavbarLayout">
            <div className="logo">
                <h3>CaThrives</h3>
            </div>
          <div className="NavOptions">
               {
            !user && (
                     <div className="navLinks">
                       <Link to={"/"}>Sign In</Link>
                       <Link to={"/RegisterUser"}>Sign Up</Link>
                     </div>
            )
           }
           {
            user &&                <div className="profile-container">
                               <div className="checkedIn">
                            <button onClick={() => {checkedIn(user._id)}}>
                                checkedIn
                            </button>
                          </div>
                         <div className="profile">
                           
                                   
                            <div className="toggler">
                                <img
                                className="ProfilePic"
                                src={`http://localhost:8000/uploads/${user?.ProfilePic}`}
                                alt="profile"
                                  onClick={
                               () => {
                               setOpen((prev) => !prev);
                               }
                                }
                                />  
                            </div>
                          </div>
                        
                           {
                            
                          open && <div className="dropDown">
                         <div className="profile">  
                              <div className="toggler">
                               <DropDown />
                             </div>
                              <div className="user-detail">
                                 <p id="Headline"> {user?.Name} </p>
                                 <p>{user?.Email}</p> 
                              </div>
                          </div>
                           <hr />
                       <Link to={"/Profile"}><i className="fa-regular fa-user"></i>Profile</Link><hr />
                       <button id="logout-btn" onClick={logout}><i className="fa-solid fa-arrow-right-from-bracket"></i>Logout</button>
                        </div>
                        }
                   
                  </div>
           }
          </div>
        </div>
            
            </>        
    );
}

  export default NavBar;