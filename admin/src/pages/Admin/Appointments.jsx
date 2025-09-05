import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext';
import {assets} from "../../assets/assets"
import { toast } from 'react-toastify';
import { AppContext } from '../../context/AppContext';

export default function Appointments() {
  
  const {appointments,doctors,users,getAllAppointments,getAllDoctors,cancelAppointment}=useContext(AdminContext); 
  
  
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

   
  function formatDate(inputDate) { 
    const [year, month, day] = inputDate.split("-");  
    return `${parseInt(day)} ${months[parseInt(month) - 1]}, ${year}`;
  }

  function calculateAge(birthday){
     const today=new Date().getFullYear();
     const doy=new Date(birthday).getFullYear();
     return today-doy;
  }


  return (
    <div>
      <p className='text-[#323232] text-xl  font-semibold mb-7'>All Appointments</p>
      <div className='w-full  shadow-xl max-h-screen overflow-y-scroll'>
        <div className='grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] p-5 border-b border-b-[#E1E1E1] text-semibold '>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Doctor</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>
        {
          users && doctors && appointments?.map((appointment,index) => {
            const docData=doctors.find(doc=> doc._id===appointment.docId);
            const userData=users.find(user => user._id===appointment.userId);
            return(
              <div key={index} className='grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] p-5 border-b border-b-[#E1E1E1] hover:bg-gray-200 items-center'>
                <p>{index+1}</p>
                <div className='flex items-center gap-3'>
                  <img src={userData?.image} className='w-12 rounded-full bg-gray-100'/>
                  <p>{userData?.name}</p>
                </div> 
                <p>{calculateAge(userData?.birthday)}</p>
                <div className='flex items-center gap-3'>
                  <img src={docData?.image} className='w-12 rounded-full bg-gray-100'/>
                  <p>{docData?.name}</p>
                </div>
                <p>{formatDate(appointment.slotDate)}   |   {appointment.slotTime}</p>
                <p>{docData?.fees}</p>
                {
                  appointment.cancelled?
                  <p className='text-red-400 border p-2 rounded-full ' >Cancelled</p>:
                  <img src={assets.cancel_icon} onClick={()=>cancelAppointment(appointment._id)} className='cursor-pointer'/>
                }
              </div>
            )
          })
        }
      </div>
    </div>
  )
}
