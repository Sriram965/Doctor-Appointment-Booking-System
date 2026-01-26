import { doctorModel } from "../models/doctorModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { appointmentModel } from "../models/appoinmentModel.js";
import { userModel } from "../models/userModel.js";
import {v2 as cloudinary} from "cloudinary";

export async function toggleDoctorAvailaibility(req, res) {
  const { id, availaible } = req.body;
  try {
    const result = await doctorModel.findByIdAndUpdate(id, {
      availaible: availaible,
    });
    return res.json({ success: true, message: "Changed Successfully!" });
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
}

export async function getAllDoctors(req, res) {
  try {
    const result = await doctorModel.find({}).select(["-email", "-password"]);
    res.json({ success: true, doctors: result });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
}

//api for getting doctor login

export async function doctorLogin(req, res) {
  const { email, password } = req.body;
  try {
    const docData = await doctorModel.findOne({ email: email });
    if (!docData || !(await bcrypt.compare(password, docData.password))) {
      return res.json({ success: false, message: "Invalid credentials!" });
    }
    const token = jwt.sign({ id: docData._id }, process.env.JWT_SECRET_TOKEN);
    return res.json({
      success: true,
      message: "Successfully Logged In!",
      token,
    });
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
}

//getting the doctor data

export async function getDoctorData(req, res) {
  const { id } = req.user;
  try {
    const docData = await doctorModel.findById(id).select("-password");
    if (!docData)
      return res.json({ success: false, message: "No doctor availaible" });
    return res.json({ success: true, doctor: docData });
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
}

//getting all the appointments of a doctor
export async function getDoctorAppointments(req, res) {
  const { id } = req.user;
  try {
    const appointmentData = await appointmentModel.find({ docId: id }).lean();
    const appointments = [];
    for (const appointment of appointmentData) {
      if(true){
        const userData = await userModel.findById(appointment.userId).lean();
        appointments.push({ ...appointment, userData });
      }
    }
    return res.json({ success: true, appointments: appointments.reverse() });
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
}

//api to mark doctor to be completed

export async function completeAppointment(req,res){
  const {a_id}=req.body;
  try{
      await appointmentModel.findByIdAndUpdate(a_id,{isCompleted:true});
      return res.json({success:true,message:"Completed Appointment!"})
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
}

//api for editing the doctor profile

export async function editProfile(req,res){
  try{
    const {name,experience,about,address,fees}=req.body;
    const updatedDoctor={name,experience,about,address:JSON.parse(address),fees};
    if(req.file){
      const imageUpload=await cloudinary.uploader.upload(req.file.path,{resource_type:"image"});
      const imageURL=imageUpload.secure_url;
      updatedDoctor.image=imageURL;
    }
    const { id } = req.user;
    await doctorModel.findByIdAndUpdate(id,updatedDoctor);
    return res.json({success:true,message:"Successfully Updated!"})
  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
}
