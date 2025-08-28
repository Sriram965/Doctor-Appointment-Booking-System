import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    image:{type:String,default:"https://res.cloudinary.com/dlwgmwuuc/image/upload/v1756311362/profile_pic_gd4kef.png"},
    phone:{type:String,default:""},
    gender:{type:String,default:""},
    birthday:{type:Date,default:new Date("1-11-1111")},
    address:{type:Object,default:{line1:"",line2:""}}
})

export const userModel=mongoose.models.user || mongoose.model("user",userSchema);