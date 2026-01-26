import React, { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";

export default function DoctorDashboard() {
  const { doctor, appointments, completeAppointment, cancelAppointment } =
    useContext(DoctorContext);

  let earnings = 0;
  let patients = [];

  appointments.forEach((appointment) => {
    if (appointment.isCompleted && !appointment.cancelled)
      earnings += appointment.amount;
    if (!patients.includes(appointment.userId))
      patients.push(appointment.userId);
  });

  return (
    <div className="max-w-3/4">
      <div className="flex justify-between gap-5">
        <div className="flex gap-2 items-center p-5 shadow-lg rounded-lg">
          <img src={assets.appointments_icon} className="w-12" />
          <div>
            <p>{appointments.length}</p>
            <p className="font-light">Appointments</p>
          </div>
        </div>
        <div className="flex gap-2 items-center p-5 shadow-lg rounded-lg">
          <img src={assets.patients_icon} className="w-12" />
          <div>
            <p>{patients.length}</p>
            <p className="font-light">Patients</p>
          </div>
        </div>
        <div className="flex gap-2 items-center p-5 shadow-lg rounded-lg">
          <img src={assets.earning_icon} className="w-12" />
          <div>
            <p>{earnings}</p>
            <p className="font-light">Earnings</p>
          </div>
        </div>
      </div>
      <div className="p-5 border border-gray-300 mt-5 rounded-lg">
        <div className="flex gap-5 border-b border-b-gray-100 pb-5">
          <img src={assets.appointment_icon} className="w-4" />
          <p>Latest Appointments</p>
        </div>
        {appointments?.slice(0, 10).map((appointment, index) => {
          return (
            <div key={index} className="flex p-4 items-center gap-4">
              {/* <img
                src={appointment.userData.image}
                className="w-12 rounded-full"
              /> */}
              <div className="flex-1">
                {/* <p className="text-sm font-normal">
                  {appointment.userData.name}
                </p> */}
                <p className="text-sm font-normal">
                  {appointment.slotDate} {appointment.slotTime}
                </p>
              </div>
              {appointment.isCompleted ? (
                <p className="text-green-600 p-2 rounded-full  border">
                  Completed
                </p>
              ) : appointment.cancelled ? (
                <p className="text-red-600 p-2 rounded-full  border">
                  Cancelled
                </p>
              ) : (
                <div className="flex">
                  <img
                    src={assets.cancel_icon}
                    onClick={() => cancelAppointment(appointment._id)}
                    className="w-12 cursor-pointer"
                  />
                  <img
                    src={assets.tick_icon}
                    onClick={() => completeAppointment(appointment._id)}
                    className="w-12 cursor-pointer"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
