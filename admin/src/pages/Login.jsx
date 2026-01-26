import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
import axios from "axios";
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AdminContext } from '../context/AdminContext';

export default function Login() {
  const [log,setLog]=useState("Admin")
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const {setLogger} = useContext(AppContext);

  const navigate=useNavigate();

  async function onSubmitHandler(e){
    e.preventDefault();
    try{
       if(log==='Admin'){
         const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_URL}login`,{email,password});
         if(data.success){
          localStorage.setItem("atoken",data.token);
          if(localStorage.getItem("dtoken")) localStorage.removeItem("dtoken");
          navigate("/admin");
          setLogger("Admin");
          toast.success("Logged In Successfully");
         }else{
          toast.error(data.message);
         }
       }else{
         const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_DOCTOR_URL}login`,{email,password});
         if(data.success){
          localStorage.setItem("dtoken",data.token);
          if(localStorage.getItem("atoken")) localStorage.removeItem("atoken");
          navigate("/doctor");
          setLogger("Doctor");
          toast.success("Logged In Successfully");
         }else{
          toast.error(data.message);
         }
       }
    }catch(err){
      console.log(err.message);
      toast.error(err.message);
    }
  }

  return (
    <div className='flex items-center justify-center h-screen'>
      <form onSubmit={onSubmitHandler}>
        <div className='flex flex-col gap-5 m-1/2 rounded-2xl  p-8 shadow-xl min-w-100 text-gray-600 border border-gray-200'>
          <p className='text-2xl font-bold text-center bg-gray-50'><span className='text-[#5F6FFF]'>{log}</span> Login</p>
          <div  className="text-sm">
            <p>Email:</p>
            <input className="border border-gray-300 w-full p-2 rounded-md my-2" type='email' name='email' placeholder={`${log}@example.com`} value={email} onChange={(e)=>setEmail(e.target.value)} required/>
          </div>
          <div className="text-sm">
            <p>Password:</p>
            <input className="border border-gray-300 w-full p-2 rounded-md my-2" type='password' name='password' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
          </div>
          <button className='bg-[#5F6FFF] py-1 text-white rounded-md cursor-pointer'>Login</button>
          <p className="text-sm">{log=='Admin'?"Doctor":"Admin"} login? <span onClick={()=>{
            if(log==="Admin") setLog("Doctor");
            else setLog("Admin");
          }} className='text-[#5F6FFF] underline cursor-pointer'>Click here</span></p>
        </div>
      </form>
    </div>
  )
}
