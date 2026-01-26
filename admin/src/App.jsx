import { Route ,Routes, Navigate} from "react-router-dom"
import Header from "./components/Header"
import Navigation from "./components/Navigation"
import Login from "./pages/Login"
import Layout from "./components/Layout"
import Appointments from "./pages/Admin/Appointments"
import Dashboard from "./pages/Admin/Dashboard"
import DoctorForm from "./pages/Admin/DoctorForm"
import AllDoctors from "./pages/Admin/AllDoctors"
import AllPatients from "./pages/Admin/AllPatients";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DoctorDashboard from "./pages/Doctor/DoctorDashboard"
import DoctorAppointments from "./pages/Doctor/DoctorAppointments"
import DoctorProfile from "./pages/Doctor/DoctorProfile"
import {AdminContextProvider} from './context/AdminContext.jsx';
import { DoctorContextProvider } from './context/DoctorContext.jsx';
import { AppContextProvider } from './context/AppContext.jsx';



function App() {
  return (
     <div className="px-5 py-2">
      <ToastContainer />
      <AppContextProvider>
        <AdminContextProvider>
                <DoctorContextProvider>
                    <Routes>
                      <Route index element={<Login />} />
                      <Route path="/logout" element={<Login />} />
                      <Route path="/admin" element={<Layout />}>
                        <Route index element={<Navigate to="dashboard" replace />}/>
                        <Route path="dashboard"  element={<Dashboard />} />
                        <Route path="appointments" element={<Appointments />} />
                        <Route path="add-doctor" element={<DoctorForm />} />
                        <Route path="doctors-list" element={<AllDoctors />} />
                        <Route path="patients-list" element={<AllPatients />} />
                      </Route>
                      <Route path="/doctor" element={<Layout />} >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard"  element={<DoctorDashboard />} />
                        <Route path="appointments" element={<DoctorAppointments />} />
                        <Route path="profile" element={<DoctorProfile />} />
                      </Route>
                    </Routes>
                </DoctorContextProvider>
              </AdminContextProvider>
      </AppContextProvider>
    </div>
  )
}

export default App;
