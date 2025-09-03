import validator from "validator";
import { userModel } from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {v2 as cloudinary} from "cloudinary";
import { appointmentModel } from "../models/appoinmentModel.js";
//api for register

export async function registerUser(req,res){
    const {name,email,password}=req.body;
    try{
       if(!validator.isEmail(email)){
        return res.json({success:false,message:"Incorrect email"});
       }
       if(password.length < 8) {
        return res.json({success:false,message:"password must be alteast 8 characters long and strong"});
       }
       const newUser=new userModel({name,email,password:await bcrypt.hash(password,10)});
       await newUser.save();
       return res.json({success:true,message:"Registered Successfully!"});
    }catch(err){
        console.log(err.message);
        return res.json({success:false,message:err.message});
    }
}

//api for user login

export async function userLogin(req,res){
    try{
       const {email,password}=req.body;
       const result=await userModel.find({email:email});
       if( result.length===0 || ! await bcrypt.compare(password,result[0].password)){
          return res.json({success:false,message:"Invalid Credentials!"});
       }
       else {
          const token=jwt.sign({email:email},process.env.JWT_SECRET_TOKEN)
          return res.json({success:true,message:"Logged In Successfully!",token});
       } 
    }catch(err){
        return res.json({success:false,message:err.message});
    }
}

//get user profile data

export async function getProfileData(req,res) {

    try{
       const email=req.body.email;
       const result=await userModel.findOne({email:email}).select("-password");
       res.json({success:true,user:result});
    }catch(err){
       res.json({success:false,message:err.message});
    }
}

export async function editMyProfile(req,res){
   console.log(req.body);
   try{
      const {id,name,phone,gender,birthday,address,email}=req.body;
      console.log(req.body);
      const updatedUser={name,phone,gender,birthday,address:JSON.parse(address)};
      if(req.file){
         const imageUpload=await cloudinary.uploader.upload(req.file.path,{resource_type:"image"});
         const imageURL=imageUpload.secure_url;
         updatedUser.image=imageURL;
      }
      await userModel.findByIdAndUpdate({_id:id},updatedUser);
      return res.json({success:true,message:"Successfully Updated!"});
   }catch(err){
      return res.json({success:false,message:err.message});
   }
}

//api for booking appointment

export async function bookAppointment(req,res){
   try{
      const {userId,docId,slotDate,slotTime}=req.body;
      const newone={userId,docId,slotDate,slotTime};
      const newAppointment=new appointmentModel(newone);
      await newAppointment.save();
      return res.json({success:true,message:"Successfully Booked Appointmnet"});
   }catch(err){
      return res.json({success:false,message:"Unable to book appointment"})
   }
}