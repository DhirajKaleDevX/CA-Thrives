import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./LoginPage.css";
import toast from "react-hot-toast";
import NavBar from "../Navbar/NavBar";
import { Navigate } from "react-router-dom";
import RegisterUser from "../Registratiion/Register";
const LoginPage = () =>{
    const navigate = useNavigate();
     
   const existUser = JSON.parse(
    localStorage.getItem("user")
   )

if (existUser) {
  if (
    existUser.Role === "Admin" ||
    existUser.Role === "admin"
  ) {
    return <Navigate to="/user" replace />;
  }

  return <Navigate to="/Clients" replace />;
}
           


 

  const user = {
    Email : "",
    Password : ""
  }
   
      const [currUser , setCurrUser] = useState(user);
      const inputHandler = (e) => {
        const {name , value} = e.target;
          setCurrUser((prevUser) => {
            return {
              ...prevUser,
              [name] : value
            }
          });
        console.log(currUser);
      }

      const submitForm = async (e) => {
            e.preventDefault();
      
           try{
               const response = await axios.post(
                "http://localhost:8000/api/auth",
                currUser
              );
               localStorage.setItem("user",
                JSON.stringify
                (response.data.user)
              ); 
              
             if(response.data.user.Role === "Admin"  || response.data.user.Role === "admin"){
                 navigate("/user");
             }
             else{
              navigate("/Clients");
             }
             toast.success(response.data.msg , {position : "top-right"});
           }
           catch (error){
             console.log(error);
             toast.error("Login Failed" , {position :"top-right"});
           }
        
      }
    return(
          <>
          <NavBar />  
          <div className="AddUser">
            
          <form className="AddUserForm"onSubmit={submitForm} > 
               <h3>CA Thrives</h3>
            <p>Practice Management Platform </p>
             <div className="inputgroups">
                <label htmlFor="Name">Email  </label>
                <input type="text" id="Email" value={currUser.Email} onChange={inputHandler}  name="Email" placeholder="your.email@example.com" autoComplete="off" />   
            </div>
             <div className="inputgroups">
                <label htmlFor="Email">Password   </label>
                <input type="password"   name="Password" value={currUser.Password} onChange={inputHandler} id="Password" placeholder=" Enter your password " autoComplete="off" />   
             </div>
             
              <div className="inputgroups">
                <button type="submit"> Sign In</button>
                <Link to={'/RegisterUser'}>New firm ? <span>Create a trial account</span></Link>
              </div>
          </form>
        </div>
          </>
    );
}

  export default LoginPage;