import React from 'react'
import { Outlet, Navigate } from 'react-router-dom';
import Navigation from './Navigation';
import Header from './Header';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';


export default function Layout() {
  const {logger}=useContext(AppContext);
  
  return (
    <>
      {logger.length != 0 ? 
      <div>
        <Header />
        <div className="flex">
          <Navigation />
          <div className='flex-1 px-10 py-5'> 
              <Outlet />
          </div>
        </div>
    </div> : <Navigate to="/logout" />}
    </>
    
  )
}
