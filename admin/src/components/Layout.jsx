import React from 'react'
import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import Header from './Header';

export default function Layout() {
  return (
    <div>
      <Header />
      <div className="flex">
        <Navigation />
        <div className='flex-1 px-10 py-5'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
