import { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export const AdminContext = createContext();

export const AdminContextProvider = (props) => {
  const [doctors, setDoctors] = useState([]);

  async function getAllDoctors() {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}all-doctors`,{headers:{
          Authorisation:`Bearer ${localStorage.getItem("atoken")}`
        }}
      );
      if (!data.success) {
        toast.error(data.message);
      } else {
        setDoctors(data.doctors);
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleToggle(id, availaible) {
    try {
      const { data } = await axios.patch(
        `${import.meta.env.VITE_BACKEND_URL}change-doctor-availability`,
        { id: id, availaible: availaible },{headers:{
          Authorisation:`Bearer ${localStorage.getItem("atoken")}`
        }}
      );

      if (data.success) {
        toast.success(data.message);
        getAllDoctors();
      } else data.error(res.message);
    } catch (err) {
      toast.error(err.message);
    }
  }

  const value = { doctors, getAllDoctors,handleToggle };
  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};
