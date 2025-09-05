import React from 'react'
import { Outlet, Navigate } from 'react-router-dom';
import Navigation from './Navigation';
import Header from './Header';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import {AdminContextProvider} from '../context/AdminContext.jsx';
import { DoctorContextProvider } from '../context/DoctorContext.jsx';
import { AppContextProvider } from '../context/AppContext.jsx';

export default function Layout() {
  // const {loggedIn}=useContext(AppContext);
  
  return (
    <>
       {localStorage.getItem("atoken") || localStorage.getItem("dtoken") ? 
      <div>
      <AppContextProvider>
        <Header />
        <div className="flex">
          <Navigation />
          <div className='flex-1 px-10 py-5'> 
              <AdminContextProvider>
                <DoctorContextProvider>
                    <Outlet />
                </DoctorContextProvider>
              </AdminContextProvider>
          </div>
        </div>
       </AppContextProvider>
    </div> : <Navigate to="/logout" />}
    </>
    
  )
}
