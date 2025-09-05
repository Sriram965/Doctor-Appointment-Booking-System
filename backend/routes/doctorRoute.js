import express from "express";
import { completeAppointment, doctorLogin, editProfile, getAllDoctors, getDoctorAppointments, getDoctorData } from "../controllers/doctorController.js";
import { authDoctor } from "../middlewares/authDoctor.js";
import { cancelAppointment } from "../controllers/userController.js";
import { upload } from "../middlewares/multer.js";

export const doctorRouter=express.Router();


doctorRouter.get("/list",getAllDoctors);
doctorRouter.post("/login",doctorLogin);
doctorRouter.get("/get-profile",authDoctor,getDoctorData);
doctorRouter.get("/all-appointments",authDoctor,getDoctorAppointments);
doctorRouter.post("/complete-appointment",authDoctor,completeAppointment);
doctorRouter.post("/cancel-appointment",authDoctor,cancelAppointment);
doctorRouter.post("/edit-profile",authDoctor,upload.single('image'),editProfile)
