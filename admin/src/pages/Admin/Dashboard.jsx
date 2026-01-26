import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'

export default function Dashboard() {
  const {users,appointments,doctors,cancelAppointment}=useContext(AdminContext);

  
  return (
    <div className='max-w-3/4'>
      <div className='flex justify-between gap-5'>
        <div className="flex gap-2 items-center p-5 shadow-lg rounded-lg">
          <img src={assets.doctor_icon} className='w-12'/>
          <div>
            <p>{doctors.length}</p>
            <p className='font-light'>Doctors</p>
          </div>
        </div>
        <div className="flex gap-2 items-center p-5 shadow-lg rounded-lg">
          <img src={assets.appointments_icon} className='w-12'/>
          <div>
            <p>{appointments.length}</p>
            <p className='font-light'>Appointments</p>
          </div>
        </div>
        <div className="flex gap-2 items-center p-5 shadow-lg rounded-lg">
          <img src={assets.patients_icon} className='w-12'/>
          <div>
            <p>{users.length}</p>
            <p className='font-light'>Patients</p>
          </div>
        </div>
      </div>
      <div className='p-5 border border-gray-300 mt-5 rounded-lg'>
        <div className='flex gap-5 border-b border-b-gray-100 pb-5'>
          <img src={assets.appointment_icon} className='w-4'/>
          <p>Latest Appointments</p>
        </div>
        {
          appointments.slice(0,10).map((appointment,index) => {
            const docData=doctors?.find(doc=> doc._id===appointment.docId);
            return(
              <div key={index} className='flex p-4 items-center gap-4'>
                <img src={docData.image} className='w-12 rounded-full' />
                <div className='flex-1'>
                  <p className='text-sm font-normal'>{docData.name}</p>
                  <p className='text-sm font-normal'>{appointment.slotDate} {appointment.slotTime}</p>
                </div>
                {
                  appointment.cancelled?
                  <p className='text-red-400 border p-2 rounded-full text-sm' >Cancelled</p>:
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
