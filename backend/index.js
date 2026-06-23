import express from "express";
import mongoose, { connect, Mongoose } from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import user from "../backend/models/userModel.js";
import route from "./routes/userRoute.js";
import leaveroute from "./routes/leaveRoutes.js";
import summary from "./routes/summary.js";

let app = express( );
app.use("/uploads", express.static("uploads"));
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 7000;
const URL = process.env.MONGOURL;
console.log(URL);

mongoose.connect(URL).then(() => {
    console.log("Connected Successfully "); 
    app.listen(PORT,()=>{
     console.log(`Serever Is Running On ${PORT}`);
    })
}).catch(error =>  console.log(error));

app.use("/api" , route);
app.use("/leaveapi",leaveroute);
app.use("/summary",summary);