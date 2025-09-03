import express from "express";
import { upload } from "../middlewares/multer.js";
import { addDoctor,adminLogin, allDoctors } from "../controllers/adminController.js";
import { toggleDoctorAvailaibility } from "../controllers/doctorController.js";
import { authAdmin } from "../middlewares/authAdmin.js";

export const adminRouter=express.Router();

adminRouter.post("/add-doctor",authAdmin,upload.single('image'),addDoctor);
adminRouter.post("/login",adminLogin);
adminRouter.get("/all-doctors",authAdmin,allDoctors);
adminRouter.patch("/change-doctor-availability",authAdmin,toggleDoctorAvailaibility);