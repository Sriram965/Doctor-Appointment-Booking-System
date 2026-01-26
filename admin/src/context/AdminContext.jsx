import { useState,useEffect } from "react";
import { createContext ,useContext} from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { AppContext } from "./AppContext";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "gray"
};

export const AdminContext = createContext();

export const AdminContextProvider = (props) => {
  const {logger}=useContext(AppContext);

  const [doctors, setDoctors] = useState([]);
  const [appointments,setAppintments]=useState([]);
  const [users,setUsers]=useState([]);


  async function getAllDoctors() { 
    try {
      const { data } = await axios.get(
        `http://localhost:3000/api/doctor/list`,{headers:{
          Authorization:`Bearer ${localStorage.getItem("atoken")}`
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

  async function getAllAppointments() { 
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}all-appointments`,{headers:{
          Authorization:`Bearer ${localStorage.getItem("atoken")}`
        }}
      );
      if (!data.success) {
        toast.error(data.message);
      } else {
        setAppintments(data.appointments);
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function getAllUsers() {
    try {
      const { data } = await axios.get(
        `http://localhost:3000/api/admin/users-list`,{headers:{
          Authorization:`Bearer ${localStorage.getItem("atoken")}`
        }}
      );
      if (!data.success) {
        toast.error(data.message);
      } else {
        setUsers(data.users);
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
          Authorization:`Bearer ${localStorage.getItem("atoken")}`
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

  
  async function cancelAppointment(a_id){ 
      try{
        const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_URL}cancel-appointment`,{a_id:a_id},{headers:{
            Authorization:`Bearer ${localStorage.getItem("atoken")}`
          }}
        );
        toast.success(data.message);
        await getAllAppointments();
        await getAllDoctors();
      }catch(err){
        toast.error(err.message);
      }
    }



   useEffect(()=>{
    if(logger==="Admin"){
      (async (params) => {
        await getAllAppointments();
        await getAllUsers();
        await getAllDoctors();
     })()
    } 
  },[logger]);

   if(logger==="Admin" && (doctors.length==0 || appointments.length==0 || users.length==0)){
      return (<ClipLoader
        cssOverride={override}
        size={300}
        aria-label="Loading Spinner"
        data-testid="loader"
      />)
    }

  

  const value = { doctors, getAllDoctors,handleToggle ,appointments,getAllAppointments, users, getAllUsers,cancelAppointment};
  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};
