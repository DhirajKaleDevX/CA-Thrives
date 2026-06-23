    import React, { useState } from "react";
   
    import axios from "axios"
    import "./addUser.css"
    import toast from "react-hot-toast";

    const AddUser = ({fetchData , closeModel}) =>  {
        const users = {
            Name : "", 
            Email : "" , 
            Password : "", 
            Mobile : "",
            Role : "",
            ProfilePic : ""
        }
        const [user,setUser] = useState(users);
        const inputHandler = (e) => {
            const {name , value , files} = e.target;
            if(name === "ProfilePic"){
                setUser((prevUser) => {
                return{
                    ...prevUser,
                    ProfilePic : files[0]
                }
                });
            }
            else {
                setUser({...user,
                [name] : value,
            
            });
            }
            
        }
        const submitForm = async(e) => {
            e.preventDefault();
            const url = "http://localhost:8000/api/create";
            const formData = new FormData();
            formData.append("Name", user.Name);
            formData.append("Email", user.Email);
            formData.append("Password", user.Password);
            formData.append("Mobile", user.Mobile);
            formData.append("Role",user.Role);
            formData.append("ProfilePic", user.ProfilePic);
            await axios.post(url,formData)
            .then((response) => {

                console.log(response);
                toast.success(response.data.msg, {position : "top-right"});
                fetchData();
                closeModel();            
            })
            .catch((error) => {
                console.log(error);
                toast.error( "Failed Please Fill All Fields",{position : "top-right"})
            })
        }
        return(
            <>
            <div className="addUser">
            <form className="addUserForm" onSubmit={submitForm}> 
                <h3>Create Trial Account</h3>
                <p>Explore all features with a free trial</p>
                <div className="inputgroups">
                    <label htmlFor="Name">Full name  </label>
                    <input type="text" id="Name" name="Name" onChange={inputHandler} placeholder=" Enter FullName " autoComplete="off" />   
                </div>
                <div className="inputgroups">
                    <label htmlFor="Email">Email    </label>
                    <input type="email" name="Email" onChange={inputHandler} id="Email" placeholder=" Enter Email " autoComplete="off" />   
                </div>
                <div className="inputgroups">
                    
                    <label htmlFor="Password">Password  </label> 
                    <input type="password" name="Password" onChange={inputHandler} id="Password" placeholder=" Enter Password" autoComplete="off" />  
                </div>
                <div className="inputgroups">
                    
                    <label htmlFor="Mobile">Mobile  </label> 
                    <input type="tel" name="Mobile" onChange={inputHandler} id="Mobile" placeholder=" Enter Mobile" autoComplete="off" />  
                </div>
                <div className="inputgroups">
                    
                    <label htmlFor="Mobile">Role  </label> 
                    <input type="text" name="Role" onChange={inputHandler} id="Role" placeholder=" User Role" autoComplete="off" />  
                </div>
                <div className="inputgroups">
                    
                    <label htmlFor="ProfilePic">Profile Pic</label> 
                    <input type="file" name="ProfilePic" onChange={inputHandler} id="ProfilePic"  autoComplete="off" />  
                </div>
                <div className="inputgroups">
                    <button type="submit"> Sign Up </button>
                </div>
            </form>
            </div>
            </>
        )
    }

    export default AddUser;