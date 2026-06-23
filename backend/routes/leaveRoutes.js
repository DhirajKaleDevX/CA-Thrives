import express from "express";
import { approve, createLeave, declined, getAllLeaves, myleaves } from "../controller/leaveController.js";

const leaveroute = express.Router();


leaveroute.post("/createLeave",createLeave);
leaveroute.get("/getAllLeaves",getAllLeaves);
leaveroute.get("/myleaves/:id",myleaves);
leaveroute.put("/approve/:id",approve);
leaveroute.put("/declined/:id",declined);
export default leaveroute;