import express from "express";
import { getProfileData, registerUser, userLogin } from "../controllers/userController.js";


export const userRouter =express.Router();


//for registering

userRouter.post("/register",registerUser);
userRouter.post("/login",userLogin);
userRouter.post("/getMyProfile",getProfileData)