import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import NavBar from "../Navbar/NavBar";

// import { useParams } from "react-router-dom";

const UpdateUser = () => {
  const user = {
    Name : "",
    Email : "",
    role : ""
  };
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [users, setUsers] = useState(user);


  const inputHandler = (e) => {
    const {name , value} = e.target;
      setUsers({...users, [name] : value});
     console.log(users);
  }

   useEffect(() => {
        axios.get(`http://localhost:8000/api/findOne/${id}`)
        .then((response) => {
          console.log(response);
          setUsers(response.data)

        })
        .catch((error) => 
          console.log(error)
        );
   },[id]);

   const submitForm = async(e) => {
     e.preventDefault();
     await axios.put(`http://localhost:8000/api/update/${id}`,users)
     .then((response) => {
       toast.success(response.data.msg , {position : "top-right"})
       navigate("/user");
     })
     .catch((error) => console.log(error));
   }
    return(
         <>
           <NavBar />
                <div className="AddUser">
            <Link to={"/user"}><i className="fa-solid fa-arrow-left"></i></Link>
            <h3>Update User</h3>
          <form className="AddUserForm" onSubmit={submitForm}> 
             <div className="inputgroups">
                <label htmlFor="Name">Full name  </label>
                <input type="text" id="Name" value={users.Name} onChange={inputHandler} name="Name" placeholder=" Enter FullName " autoComplete="off" />   
            </div>
             <div className="inputgroups">
                <label htmlFor="Role">Role    </label>
                <input type="text"   name="Role" value={users.Role} onChange={inputHandler} id="Role" placeholder=" Enter Role " autoComplete="off" />   
             </div>
             
             <div className="inputgroups">
                <label htmlFor="Email">Email    </label>
                <input type="email"   name="Email" value={users.Email} onChange={inputHandler} id="Email" placeholder=" Enter Email " autoComplete="off" />   
             </div>
             
              <div className="inputgroups">
                <button type="suibmit"> Update User</button>
              </div>
          </form>
        </div>
         </>
    );
}
    export default UpdateUser;