import express from "express";
import { monthlySummary } from "../controller/monthlySummary.js";

const summary = express.Router();

 summary.get("/monthlySummary/:id" , monthlySummary);


 export default summary;