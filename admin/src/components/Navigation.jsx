import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext.jsx";

export default function Navigation() {
  const { logger } = useContext(AppContext);
  console.log(logger);
  return (
    <div className="w-1/5  border-r border-[#BEBEBE] min-h-screen px-3 py-2">
      <NavLink
        to="dashboard"
        className={({ isActive }) =>
          `p-4 text-sm flex gap-3 items-center ${
            isActive ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]" : ""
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
            isActive ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]" : ""
          }`
        }
      >
        <img src={assets.appointment_icon} className="w-4" />
        <p>Appointments</p>
      </NavLink>
      {logger === "Admin" && (
        <>
          <NavLink
            to="add-doctor"
            className={({ isActive }) =>
              `p-4 text-sm flex gap-3 items-center ${
                isActive ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]" : ""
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
                isActive ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]" : ""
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
                isActive ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]" : ""
              }`
            }
          >
            <img src={assets.patients_nav_icon} className="w-4" />
            <p>Patients List</p>
          </NavLink>
        </>
      )}
      {logger === "Doctor" && (
        <>
          <NavLink
            to="profile"
            className={({ isActive }) =>
              `p-4 text-sm flex gap-3 items-center ${
                isActive ? "bg-[#F2F3FF] border-r-4 border-[#5F6FFF]" : ""
              }`
            }
          >
            <img src={assets.patient_icon} className="w-4" />
            <p>Profile</p>
          </NavLink>
        </>
      )}
    </div>
  );
}
