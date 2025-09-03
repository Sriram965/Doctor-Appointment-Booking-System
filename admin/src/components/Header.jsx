import React from 'react';
import {assets} from "../assets/assets";
import {NavLink} from "react-router-dom";

export default function Header() {
  return (
    <div className='flex justify-between items-center border-b p-3  border-[#BEBEBE]'>
      <NavLink to="/" className="cursor-pointer text-sm flex gap-3 items-center justify-center">
        <img src ={assets.admin_logo} className='w-48 pr-3'/>
        <button className='text-[#4B5563] p-1 border rounded-lg  border-[#4B5563] cursor-pointer'>Admin</button>
      </NavLink>
      <NavLink to="/logout" onClick={()=>localStorage.removeItem("atoken")}  className="cursor-pointer text-sm">
        <button className='bg-[#5F6FFF] text-white px-5 py-3 rounded-2xl cursor-pointer'>Logout</button>
      </NavLink>
    </div>
  )
}
