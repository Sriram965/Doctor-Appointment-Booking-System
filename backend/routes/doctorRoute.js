import express from "express";
import { getAllDoctors } from "../controllers/doctorController.js";


export const doctorRouter=express.Router();


doctorRouter.get("/list",getAllDoctors);



