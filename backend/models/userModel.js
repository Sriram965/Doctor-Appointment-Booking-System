import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    image:{type:String,default:""},
    phone:{type:String,required:true},
    gender:{type:String,required:true,default:""},
    birthday:{type:Date,required:true},
    address:{type:Object,default:{line1:"",line2:""}}
})

export const userModel=mongoose.model.user || mongoose.model("user",userSchema);