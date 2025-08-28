import validator from "validator";
import { userModel } from "../models/userModel.js";
import bcrypt from "bcrypt"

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
       if(result.length===0 || !bcrypt.compare(result[0].password,password)){
          res.json({success:false,message:"Invalid Credentials!"});
       }
       else {
          res.json({success:true,message:"Logged In Successfully!",email:email});
       } 
    }catch(err){
        res.json({success:false,message:err.message});
    }
}

//get user profile data

export async function getProfileData(req,res) {
    try{
       const {email}=req.body;
       console.log(email);
       const result=await userModel.findOne({email:email}).select("-password");
       res.json({success:true,user:result});
    }catch(err){
       res.json({success:false,message:err.message});
    }
}