import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import {toast} from "react-toastify"

export default function Navigation() {
  return (
    <div className="w-1/5  border-r border-[#BEBEBE] min-h-screen px-3 py-2">
      <NavLink
        to="/admin/dashboard"
        className={({ isActive }) =>
          `p-4 text-sm flex gap-3 items-center ${
            isActive
              ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]":""
          }`
        }
      >
        <img src={assets.home_icon} className="w-4" />
        <p>Dashboard</p>
      </NavLink>
      <NavLink
        to="appointments"
        className={({ isActive }) =>
          `p-4 text-sm flex gap-3 items-center ${
            isActive
              ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]":""
          }`
        }
      >
        <img src={assets.appointment_icon} className="w-4" />
        <p>Appointments</p>
      </NavLink>
      <NavLink
        to="add-doctor"
        className={({ isActive }) =>
          `p-4 text-sm flex gap-3 items-center ${
            isActive
              ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]":""
          }`
        }
      >
        <img src={assets.add_icon} className="w-4" />
        <p>Add Doctor</p>
      </NavLink>
      <NavLink
        to="doctors-list"
        className={({ isActive }) =>
          `p-4 text-sm flex gap-3 items-center ${
            isActive
              ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]":""
          }`
        }
      >
        <img src={assets.doctor_nav_icon} className="w-4" />
        <p>Doctors List</p>
      </NavLink>
      <NavLink
        to="patients-list"
        className={({ isActive }) =>
          `p-4 text-sm flex gap-3 items-center ${
            isActive
              ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]":""
          }`
        }
      >
        <img src={assets.patients_nav_icon} className="w-4" />
        <p>Patients List</p>
      </NavLink>
    </div>
  );
}
