import bcrypt from "bcrypt";
import {v2 as cloudinary} from "cloudinary";
import {doctorModel} from "../models/doctorModel.js";
import validator from "validator";
import jwt from "jsonwebtoken"
import { appointmentModel } from "../models/appoinmentModel.js";
import { userModel } from "../models/userModel.js";



//adding a new doctor
export async function addDoctor(req, res) {
  try {
    const {
      name,email,password, speciality,
      degree,experience,about,
      availaible,fees,address,
    } = req.body;

    //validating email
    if(!validator.isEmail(email)){
        return res.json({success:false,message:"please enter a valid email"});
    }

    //for password
    if(password.length<8){
        return res.json({success:false,message:"enter a strog password and a password of length 8"});
    }

    //hashing password using bcrypt
    const hashedPassword=await bcrypt.hash(password,10);

    //uploading image to cloudinary here already multer will add file to the request 
    const imageUpload=await cloudinary.uploader.upload(req.file.path,{resource_type:"image"});
    const imageURL=imageUpload.secure_url;

    const doctorData={name,email,password:hashedPassword, speciality,
      degree,experience,about,
      availaible,fees,address:JSON.parse(address),image:imageURL,date:Date.now()};
    const newDoctor=new doctorModel(doctorData);
    await newDoctor.save();
    return res.json({success:true,message:"new Doctor Details Added Successfully!"});
    
  } catch (err) {
    console.log(err.message);
    return res.json({success:false,message:err.message});
  }
}

//api for admin login
export async function adminLogin(req,res) {
  try{
    const {email,password}=req.body;
    if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
        const token=jwt.sign({email:email},process.env.JWT_SECRET_TOKEN);
        return res.json({success:true,token:token});
    }else{
      return res.json({success:false,message:"Invalid Credentials"});
    }
  }catch (err) {
    console.log(err.message);
    return res.json({success:false,message:err.message});
  }
}

//api for getting all the doctors
export async function allDoctors(req,res){
  try{
      const data=await doctorModel.find({}).select("-password");
      res.json({success:true,doctors:data});
  }catch(err){
    return res.json({success:false,message:err.message})
  }
}

//api for getting appointments
export async function allAppointments(req,res) {
  try{
     const appointments=await appointmentModel.find({});
     return res.json({success:true,appointments:appointments.reverse()});
  }catch(err){
    return res.json({success:false,message:err.message});
  }
}

//api for getting users
export async function allUsers(req,res) {
  try{
     const users=await userModel.find({}).select("-password");
     return res.json({success:true,users});
  }catch(err){
    return res.json({success:false,message:err.message});
  }
}
