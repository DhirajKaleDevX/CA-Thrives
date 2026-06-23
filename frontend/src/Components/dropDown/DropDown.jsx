import React, { useEffect, useState } from "react";
import "./DropDown.css";
const DropDown = () => {
    const [user,setUser] = useState(null);

    useEffect(() => {
        const data = JSON.parse(
            localStorage.getItem("user")
        );
        setUser(data)
    },[])

    useEffect(() => {
   console.log(user);
   console.log(user?.ProfilePic);
}, [user]);
        return (
        <>
          
                    {/* <img className="ProfilePic"
                    src={`http://localhost:8000/uploads/${user?.ProfilePic}`}
                    alt="profile"
                    />
                 */}
      <img
      className="ProfilePic"
      src={`http://localhost:8000/uploads/${user?.ProfilePic}`}
      alt="profile"
      />
      
     

           
            
        </>
    )   
}
    export default DropDown;
