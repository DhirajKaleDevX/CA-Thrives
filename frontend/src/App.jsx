
import '../src/style/App.css'
import User from './Components/getUser/User';
import AddUser from './Components/addUser/addUser';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UpdateUser from './Components/updateUser/updateUser';
import LoginPage from './Components/LoginPage/userLogin';
import Profile from './Components/Profile/Profile';
import UserDetails from "./Components/UserDetails/UserDetails"
import RegisterUser from './Components/Registratiion/Register';
import Clients from './Components/Clients/Clients';
import Attendence from './Components/Attendence/Attendence';
export default function App(){
  const route = createBrowserRouter([
    {
      path : "/",
      element : <LoginPage />
    },
    {
      path : "/user",
      element: <User />,
    },
    {
      path : "/add",
      element : <AddUser />
    },
    {
      path :"/RegisterUser",
      element : <RegisterUser />
    },
    {
      path : "/edit/:id",
      element : <UpdateUser />
    },
    {
      path :"/Profile",
      element : <Profile />
    },
    {
      path : "/user/:id",
      element : <UserDetails />
    },
    {
      path : "/Clients",
      element : <Clients />
    },
    {
      path : "/Attendence",
      element: <Attendence />
    }
  ])
  return (
    <div className='App'>
      <RouterProvider router={route}></RouterProvider>
      
    </div>
  )
}
