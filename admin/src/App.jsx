import { Route ,Routes} from "react-router-dom"
import Header from "./components/Header"
import Navigation from "./components/Navigation"
import Login from "./pages/login"
import Layout from "./components/Layout"
import Appointments from "./pages/Admin/Appointments"
import Dashboard from "./pages/Admin/Dashboard"
import DoctorForm from "./pages/Admin/DoctorForm"
import AllDoctors from "./pages/Admin/AllDoctors"
import AllPatients from "./pages/Admin/AllPatients";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



function App() {
  return (
     <div className="px-5 py-2">
      <ToastContainer />
      <Routes>
        <Route index element={<Login />} />
        <Route path="/logout" element={<Login />} />
        <Route path="/admin" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard"  element={<Dashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="add-doctor" element={<DoctorForm />} />
          <Route path="doctors-list" element={<AllDoctors />} />
          <Route path="patients-list" element={<AllPatients />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App;
