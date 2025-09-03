import express from "express";
import { bookAppointment, editMyProfile, getProfileData, registerUser, userLogin } from "../controllers/userController.js";
import { upload } from "../middlewares/multer.js";
import { authUser } from "../middlewares/authUser.js";


export const userRouter =express.Router();


//for registering

userRouter.post("/register",registerUser);
userRouter.post("/login",userLogin);
userRouter.get("/getMyProfile",authUser,getProfileData);
userRouter.post("/edit-my-profile",authUser,upload.single("image"),editMyProfile);
userRouter.post("/book-appointment",bookAppointment);