import React, { useState } from "react";
import {assets} from "../../assets/assets.js";
import { toast } from 'react-toastify';
import axios from "axios";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "gray"
};

export default function DoctorForm() {

  const [loading,setLoading]=useState(false);
  const initialDetails={
      name: "",
      email: "",
      image:"",
      password: "", 
      speciality: "",
      degree: "",
      experience: "",
      about: "" ,
      fees:0,
      address: {
        line1:"",
        line2:""
      }    
  }

  const [preview, setPreview] = useState(null);

  const [details, setDetails] = useState(initialDetails);

  function handleChange(e){
    setDetails({...details,[e.target.name]:e.target.value});
  }

  async function handleSubmit(e){
    e.preventDefault();

    if(!details.image) return toast.error("Upload Image");

    const formDoctor=new FormData();
    formDoctor.append("name",details.name);
    formDoctor.append("email",details.email);
    formDoctor.append("password",details.password);
    formDoctor.append("image",details.image);
    formDoctor.append("speciality",details.speciality);
    formDoctor.append("degree",details.degree);
    formDoctor.append("experience",details.experience);
    formDoctor.append("about",details.about);
    formDoctor.append("address",JSON.stringify(details.address));
    formDoctor.append("fees",details.fees);


    setLoading(true);
    try{
        const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_URL}add-doctor`,formDoctor,{headers:{
          Authorisation:`Bearer ${localStorage.getItem("atoken")}`
        }});
        console.log(data);
        setLoading(false);
        if(data.success)toast.success(data.message);
        else toast.error(data.message);
    }catch(err){
       toast.error(err.message);
    }finally{
      setDetails(initialDetails);
      setPreview(null);
    }
  }

  return (
    <>
      {loading?<ClipLoader
        loading={loading}
        cssOverride={override}
        size={300}
        aria-label="Loading Spinner"
        data-testid="loader"
      />:
      <form onSubmit={handleSubmit}>
      <div className="text-gray-700 max-w-3/4">
        <p className="text-2xl font-semibold">Add Doctor</p>
        <div className="flex gap-4 items-center my-5 ">
          <label htmlFor="doc-img">
              <img src={preview || assets.upload_area} className="w-36 h-36 rounded-full"/>
          </label>
          <input  onChange={(e)=>{setPreview(URL.createObjectURL(e.target.files[0])); setDetails({...details,image:e.target.files[0]})}} type="file" id="doc-img" hidden />
          <p> Upload Doctor <br/> Picture</p>
        </div>
        <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-sm my-8">
          <div>
            <p>Doctor Name</p>
            <input
              name="name"
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              placeholder="Name"
              type="text"
              onChange={handleChange}
              value={details.name}
              required
            />
          </div>
          <div>
            <p>Speciality</p>
            <select
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              name="speciality"
              onChange={handleChange}
              value={details.speciality}
              required
            >
              <option value="" selected disabled>
                -- Select a Speciality --
              </option>
              <option value="General physician">General physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Pediatricians">Pediatricians</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Gastroenterologist">Gastroenterologist</option>
            </select>
          </div>
          <div>
            <p>Doctor Email</p>
            <input
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              type="email"
              placeholder="Your Email"
              name="email"
              onChange={handleChange}
              value={details.email}
              required
            />
          </div>
          <div>
            <p>Education</p>
            <input
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              type="text"
              placeholder="Education"
              name="degree"
              onChange={handleChange}
              value={details.degree}
              required
            />
          </div>
          <div>
            <p>Doctor Password</p>
            <input
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              type="password"
              placeholder="Password"
              name="password"
              onChange={handleChange}
              value={details.password}
              required
            />
          </div>
          <div>
            <p>Address</p>
            <input
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              type="text"
              placeholder="Address1"
              name="line1"
              onChange={(e)=>setDetails({...details,address:{...details.address,line1:e.target.value}})}
              value={details.address.line1}
              required
            />
            <input
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              type="text"
              placeholder="Address2"
              name="line2"
              onChange={(e)=>setDetails({...details,address:{...details.address,line2:e.target.value}})}
              value={details.address.line2}
              required
            />
          </div>

          <div>
            <p>Experience</p>
            <select
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              name="experience"
              onChange={handleChange}
              value={details.experience}
              required
            >
              <option value="" selected disabled>
                -- Select Experience --
              </option>
              <option value="1 Years">1 Years</option>
              <option value="2 Years">2 Years</option>
              <option value="3 Years">3 Years</option>
              <option value="4 Years">4 Years</option>
              <option value="5 Years">5 Years</option>
              <option value="More Than 5 Years">More Than 5 Years</option>
            </select>
          </div>

          <div>
            <p>Fees</p>
            <input
              className="mt-2 mb-2 w-full border border-[#C1C1C1] rounded-lg px-2 py-1"
              type="number"
              placeholder="Your Fees"
              name="fees"
              onChange={handleChange}
              value={details.fees}
              required
            />
          </div>
        </div>
        <div>
          <p>About Me</p>
          <textarea
            rows="5"
            className=" mt-2  w-full border border-[#C1C1C1] rounded-lg px-2 py-1 "
            placeholder="write about yourself"
            name="about"
            onChange={handleChange}
            value={details.about}
          />
        </div>
        <button type="submit"  className="bg-[#5F6FFF] text-white px-6 py-2 my-3 rounded-lg cursor-pointer">
          Add Doctor
        </button>
      </div>
    </form>}
    </> 
  );
}
