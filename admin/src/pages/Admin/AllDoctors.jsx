import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

export default function AllDoctors() {
  const {doctors,getAllDoctors,handleToggle}=useContext(AdminContext);

  useEffect(()=>{
      (async function(){   
         await getAllDoctors();
      })();
  },[doctors])

  return (
    <div className='text-gray-800'>
      <p className='my-7 text-2xl font-medium'>All Doctors</p>
      <div className='flex gap-10 flex-wrap'>
        {
          doctors?.map(doctor =>
            <div key={doctor._id} className='rounded-lg border border-[#C9D8FF] group'>
              <div className='bg-[#EAEFFF] max-w-56 group-hover:bg-[#5F6FFF] transition-all '>
               <img className="p-8 w-56 object-contain" src={doctor.image} alt='Doctor Image'/>
              </div>
              <p className='px-5 py-2 text-xl font-medium'>{doctor.name}</p>
              <p className='px-5 py-2 text-sm '>{doctor.speciality}</p>
              <div className='p-3'>
                <input type='checkbox' onChange={()=>handleToggle(doctor._id,!doctor.availaible)} checked={doctor.availaible}/>
                <span className='ml-4 text-sm'>Availaible</span>
              </div>
            </div>
          )
        }
      </div>
    </div>
  )
}
