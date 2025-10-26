import React from 'react'
import { ToastContainer } from 'react-toastify'
import Navbar from '../navbar/Navbar'
import { Outlet } from 'react-router-dom'

const Root = () => {
  return (
    <div className='w-screen min-h-screen bg-slate-300'>
        <Navbar/>
          <main className="flex-1 container mx-auto px-4 md:px-8 py-6">
        <Outlet />
      </main>
       
       <ToastContainer/>
    </div>

  )
}

export default Root