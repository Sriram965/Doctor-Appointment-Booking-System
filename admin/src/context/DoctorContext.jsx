import { createContext, useState ,useEffect, useContext} from "react";
import axios from "axios"
import { toast } from "react-toastify";
import { AppContext } from "./AppContext";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "gray"
};

export const DoctorContext = createContext();

export const DoctorContextProvider = (props) => {

  const {logger}=useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [users, setUsers] = useState([])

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


  async function getAllAppointments(params) {
    try{
        const {data}=await axios.get(`${import.meta.env.VITE_BACKEND_DOCTOR_URL}all-appointments`,{
            headers:{
                Authorization:`Bearer ${localStorage.getItem("dtoken")}`
            }
        });
        if(data.success) {
            toast.success(data.message);
            setAppointments(data.appointments)
        }else {
            toast.error(data.message);
        }
    }catch(err){
         toast.error(err.message);
    }
  }

  async function getDoctorData(){
    try{
        const {data}=await axios.get(`${import.meta.env.VITE_BACKEND_DOCTOR_URL}get-profile`,{
            headers:{
                Authorization:`Bearer ${localStorage.getItem("dtoken")}`
            }
        });
        if(data.success) {
            toast.success(data.message);
            setDoctor(data.doctor);
        }else {
            toast.error(data.message);
        }
    }catch(err){
         toast.error(err.message);
    }
  }

  async function completeAppointment(a_id){
    try{
      const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_DOCTOR_URL}complete-appointment`,{a_id:a_id},{
          headers:{
              Authorization:`Bearer ${localStorage.getItem("dtoken")}`
          }
      });
      if(data.success){
        // await getDoctorData();
         await getAllAppointments();
         toast.success(data.message);
      }else {
        toast.error(data.message);
      }
    }catch(err){
         toast.error(err.message);
    }
  }

  async function cancelAppointment(a_id){ 
      try{
        const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_DOCTOR_URL}cancel-appointment`,{a_id:a_id},{headers:{
            Authorization:`Bearer ${localStorage.getItem("dtoken")}`
          }}
        );
        toast.success(data.message);
        await getAllAppointments();
        //await getDoctorData();
      }catch(err){
        toast.error(err.message);
      }
  }

  useEffect(() => {
    if (logger === "Doctor") {
      (async (params) => {
        await getDoctorData();
        await getAllAppointments();
        await getAllUsers();
      })();
    }
  }, [logger]);

  if(logger==="Doctor" && (!doctor || appointments.length==0 || users.length==0)){
      return (<ClipLoader
              cssOverride={override}
              size={300}
              aria-label="Loading Spinner"
              data-testid="loader"
      />)
    }
  

  const value = {doctor,appointments,completeAppointment,cancelAppointment,getDoctorData};
  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  );
};
