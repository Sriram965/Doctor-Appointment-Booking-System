import express from "express";
import { upload } from "../middlewares/multer.js";
import { addDoctor,adminLogin, allDoctors } from "../controllers/adminController.js";
import { toggleDoctorAvailaibility } from "../controllers/doctorController.js";


export const adminRouter=express.Router();

adminRouter.post("/add-doctor",upload.single('image'),addDoctor);
adminRouter.post("/login",adminLogin);
adminRouter.get("/all-doctors",allDoctors);
adminRouter.patch("/change-doctor-availability",toggleDoctorAvailaibility);