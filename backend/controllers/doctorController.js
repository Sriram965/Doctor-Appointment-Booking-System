import { doctorModel } from "../models/doctorModel.js";


export async function  toggleDoctorAvailaibility(req,res){
    const {id,availaible}=req.body;
    
    try{
       const result=await doctorModel.findByIdAndUpdate(id,{availaible:availaible});
       console.log(result);
       res.json({success:true,message:"Changed Successfully!"});
    }catch(err){
        res.json({success:false,message:err.message})
    } 
}

export async function getAllDoctors(req,res){
    try{
      const result=await doctorModel.find({}).select(['-email','-password']);
      res.json({success:true,doctors:result});
    }catch(err){
        res.json({success:false,message:err.message});
    }
} 