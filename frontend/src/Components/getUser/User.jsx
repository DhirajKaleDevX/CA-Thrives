import React, { useEffect, useState } from "react";
import { Link, useNavigate,} from "react-router-dom";
import "./User.css";
import axios from "axios";
import NavBar from "../Navbar/NavBar";
import SideBar from "../SideBar/SideBar";
import AddUser from "../addUser/addUser";
import toast from "react-hot-toast";

const User = () => {

    const navigate = useNavigate();
    const [getUser , setGetUser] = useState([]);
    const [showAddUser , setShowAddUser] = useState(false)
    
 
    
   
            const fetchData = async() => {
        const response = await axios.get("http://localhost:8000/api/find");
        setGetUser(response.data);
         console.log(response.data.length);
    } 
       
 
    useEffect(() => {
        fetchData();
    },[]);
     
    const deleteData = async(userId) => {
         await axios.put(`http://localhost:8000/api/deleteOne/${userId}`)
         .then((response) => {
            setGetUser((prevUser) => 
                   prevUser.filter((user) => 
                    user._id != userId
                )
            )

            toast.success("Deleted Successfully " , {position : "top-right"});
         })
         .catch((error) => {
              toast.error("delete Failed");
         }) 
          
         
    }
    
    return(
        <> 
           <NavBar />  
          <div className="userManagement">
                <SideBar />
                <div className="main-Content">     
                    <div className="heading">
                        <p className="Title">User Management</p>
                        <p className="subTitle">Manage users and their module permissions</p>
                       
                    </div>
                     <hr />
                     <div className="stats">
                        <div className="totalUsers">
                            <i className="fa-solid fa-user-group"></i>
                            <h3 className="statsCount">{getUser.length}</h3>
                            <p className="statsName">Total Users</p>
                        </div>
                        <div className="activeUsers">
                            <i className="fa-solid fa-user-check"></i>
                            <h3 className="statsCount">{getUser.length}</h3>
                            <p className="statsName">Active Users</p>
                        </div>
                        <div className="inActiveUsers">
                            <i className="fa-solid fa-user-xmark"></i>
                            <h3 className="statsCount">0</h3>
                            <p className="statsName">Inavtive Users</p>
                        </div>
                        <div className="totalRoles">
                            <i className="fa-solid fa-shield"></i>
                            <h3 className="statsCount">1</h3>
                            <p className="statsName">Total Roles</p>
                        </div>
                   </div>
                     <button className="add-btn" onClick={ () => {setShowAddUser(true)}}>
                        <i className="fa-solid fa-plus"></i>Add User</button>        
        <div className="userTable">
           <table border={1} cellPadding={10} cellSpacing={0}>
             <thead>
                <tr>
                    <th>User </th>
                    <th>Contact</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                </tr>
                
             </thead>
             <tbody>
                {
                    getUser.map((prevUser) => {
                       return <tr key={prevUser._id}>
                                
                                <td>
                                    <div className="userName">
                                    <img src={`http://localhost:8000/uploads/${prevUser?.ProfilePic}`} alt="profile" />
                                    <p id="username" onClick={() => {navigate(`/user/${prevUser?._id}`)}}>{prevUser?.Name}</p>
                                    </div>
                                </td>

                                    <td>
                                        <div className="userContact">
                                      <p className="contacts"> <i className="fa-regular fa-envelope"></i> {prevUser.Email}</p>
                                      <p className="contacts"> <i className="fa-solid fa-phone"></i> {prevUser.Mobile}</p>
                                     </div>
                                    </td>
                                
                                <td>
                                      <p id="Role">{prevUser.Role}</p>
                                </td>
                                <td>
                                    <p id="Status">ACTIVE</p>
                                </td>
                                <td>
                                     <p id="Date">Apr 20, 2026</p>
                                </td>
                                <td>
                                     <button onClick={() => {deleteData(prevUser._id)}}><i className="fa-regular fa-trash-can"></i></button>
                                     <Link to={`/edit/`+prevUser._id}><i className="fa-regular fa-pen-to-square"></i></Link>
                                </td>
                              
                               </tr>
                               
                    })
                }
                
             </tbody>
           </table>
        </div>
                </div>
          </div>
           {
            showAddUser && (
                <div className="model-overlay">
                    <div className="model">
                        <button 
                        id="cancel-btn"
                         onClick={ () => {
                            setShowAddUser(false)
                         }}
                        >
                            <i className="fa-solid fa-x"></i>
                        </button>
                        <AddUser fetchData={fetchData} closeModel={() => {setShowAddUser(false)}} />
                    </div>
                </div>
            )
           }
        </>
    )
}
export default User;