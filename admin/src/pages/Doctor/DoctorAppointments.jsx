import React, { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext';
import { assets } from '../../assets/assets';

export default function DoctorAppointments() {
  const {doctor,appointments,completeAppointment,cancelAppointment}=useContext(DoctorContext);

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
        <div className='grid grid-cols-[0.5fr_3fr_1fr_1fr_3fr_1fr_1fr] p-5 border-b border-b-[#E1E1E1] text-semibold '>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>
        {
            doctor && appointments?.map((appointment,index) => {
            return(
              <div key={index} className='grid grid-cols-[0.5fr_3fr_1fr_1fr_3fr_1fr_1fr] p-5 border-b border-b-[#E1E1E1] hover:bg-gray-200 items-center'>
                <p>{index+1}</p>
                <div className='flex items-center gap-3'>
                  <img src={appointment.userData.image} className='w-12 rounded-full bg-gray-100'/>
                  <p>{appointment.userData.name}</p>
                </div> 
                <p className='border rounded-full pl-3 py-1 w-16 text-xs'>{!appointment.payment?"Online":"Cash"}</p>
                <p>{calculateAge(appointment.userData?.birthday)}</p>
                <p>{formatDate(appointment.slotDate)}   |   {appointment.slotTime}</p>
                <p>{doctor?.fees}</p>
                {
                  appointment.isCompleted? 
                  <p className='text-green-600 p-2 rounded-full  border'>Completed</p>:
                  (
                    appointment.cancelled ?
                    <p className='text-red-600 p-2 rounded-full  border'>Cancelled</p>:
                     <div className='flex'>
                        <img src={assets.cancel_icon} onClick={()=>cancelAppointment(appointment._id)}  className='w-12 cursor-pointer'/>
                        <img src={assets.tick_icon} onClick={()=>completeAppointment(appointment._id)}  className='w-12 cursor-pointer'/>
                     </div>
                  )
                }
              </div>
            )
          })
        }
      </div>
    </div>
  )
}
