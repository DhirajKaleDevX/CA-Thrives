import React, { useEffect, useState } from "react";
import NavBar from "../Navbar/NavBar";
import SideBar from "../SideBar/SideBar";
import "./client.css"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AddUser from "../addUser/addUser";
const Clients = () => {
    const navigate = useNavigate();
    
    const [users , setUsers] = useState([]);
    const [showAddUser, setShowAddUser] = useState(false);

    const fetchData = async() => {
        const response = await axios.get("http://localhost:8000/api/find");
        setUsers(response.data);
        console.log(response.data.length);
    } 

    useEffect  (() => {
        fetchData()
    },[]);

    const currUser = JSON.parse(
        localStorage.getItem("user")
    );
    const deleteOne  = async(userId) => {
          await axios.put(`http://localhost:8000/api/deleteOne/${userId}`)
          .then((response) => {
            setUsers((prevUsers) => {
                 return prevUsers.filter((user) => {
                   return user._id !== userId
                })
            })
          })
    }
    return  ( 
        <>
        
        <NavBar />
      
        <div className="clientData">  
            <SideBar />
           <div className="client-mainContent">
              <div className="client-header">
                     <div className="clients-Headings">
                   <p id="main-clientHeading">Clients</p>
                   <p id="clients-subHeading">Manage all your clients in one place</p>
                 </div>
                {
                    currUser.Role === "Admin"  || currUser.Role === "admin" && (
                        <div className="clients-Actions">
                    <button id="client-addBtn" onClick={() => {setShowAddUser(true)}}>
                        <i className="fa-solid fa-plus"></i>Add Client 
                    </button>
                    <button id="client-importBtn">
                        <i className="fa-solid fa-upload"></i>Bulk Import 
                    </button>
                </div>
                    )
                }
              </div>
              <div className="client-table">
                <table>
                    <thead>
                        <tr>
                            <th>Client</th>
                            <th>PAN/GSTIN</th>
                            <th>Categories</th>
                            <th>Contact</th>
                            <th>Risk</th>
                            <th>Status</th>
                           {
                            currUser.Role === "Admin"  || currUser.Role === "admin" && (
                                 <th>Actions</th>
                            )
                           }
                        </tr>
                    </thead>
                    <tbody>
                        
                            {
                                users.map((prevUser) => {
                                
                                   return <tr key={prevUser._id}>
                                        <td>
                                            <p id="clients-name">
                                                <i className="fa-regular fa-user"></i>
                                                {prevUser.Name}
                                                </p>
                                        </td>
                                        <td>
                                            <p id="clients-pan">N/A</p>
                                        </td>
                                        <td>
                                           <p id="clients-role">{prevUser.Role}</p>
                                        </td>
                                        <td>
                                           <div className="clients-contacts">
                                            <p id="cleints-eamil"><i className="fa-regular fa-envelope"></i>{prevUser.Email}</p>
                                            <p id="clients-phone"><i className="fa-solid fa-phone"></i>{prevUser.Mobile}</p>
                                           </div>
                                        </td>
                                        <td>
                                            <p id="clients-risk">Low</p>
                                        </td>
                                        <td>
                                            <p id="clients-status">ACTIVE</p>
                                        </td>
                                       {
                                        currUser.Role === "Admin"  || currUser.Role === "admin" &&(
                                             <td>
                                            <div className="clients-action">
                                                <i id="clients-edit" className="fa-regular fa-pen-to-square" onClick={() => {navigate(`/edit/${prevUser._id}`)}}></i>
                                                <i id="clients-delete" className="fa-regular fa-trash-can" onClick={() => {deleteOne(prevUser._id)}}></i>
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
           </div>
        </div>
        {
            showAddUser && (
                <div className="client-modelOverlay">
                    <div className="client-model">
                        <button
                        onClick={() => {setShowAddUser(false)}}
                        ><i className="fa-solid fa-x"></i>
                        </button>
                        <AddUser fetchData={fetchData} closeModel={() => {setShowAddUser(false)}} />
                    </div>
                </div>
            )
        }
        </>
    );
}

    export default Clients;