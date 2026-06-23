import express from "express"
import { attendence, auth, checkedIn, create, deleteOne, find, findOne , update, updateMany } from "../controller/userController.js";
import upload from "../middleware/multer.js";

const route = express.Router();


 route.post("/create" , upload.single("ProfilePic"),create);    
 route.get("/find",upload.single("ProfilePic"),find);
 route.get("/findOne/:id",findOne);
 route.put("/update/:id",update);
 route.put("/updateMany",updateMany);
 route.put("/deleteOne/:id",deleteOne);
 route.post("/auth",auth);
 route.get("/attendence",attendence);
 route.post("/checkedIn/:id", checkedIn);
export default route;
