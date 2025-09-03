import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    image:{type:String,default:"https://res.cloudinary.com/dlwgmwuuc/image/upload/v1756713441/upload_area_hcjumi.png"},
    phone:{type:String,default:""},
    gender:{type:String,default:""},
    birthday:{type:Date,default:new Date("1-11-1111")},
    address:{type:Object,default:{line1:"",line2:""}}
})

export const userModel=mongoose.models.user || mongoose.model("user",userSchema);