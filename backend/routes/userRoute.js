import express from "express";
import { bookAppointment, cancelAppointment, editMyProfile, getAllAppointments, getProfileData, registerUser, userLogin } from "../controllers/userController.js";
import { upload } from "../middlewares/multer.js";
import { authUser } from "../middlewares/authUser.js";


export const userRouter =express.Router();



userRouter.post("/register",registerUser);
userRouter.post("/login",userLogin);
userRouter.get("/getMyProfile",authUser,getProfileData);
userRouter.post("/edit-my-profile",authUser,upload.single("image"),editMyProfile);
userRouter.post("/book-appointment",authUser,bookAppointment);
userRouter.post("/get-my-appointments",authUser,getAllAppointments);
userRouter.post("/cancel-appointment",authUser,cancelAppointment);