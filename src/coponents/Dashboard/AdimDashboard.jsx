import React from 'react'
import Header from '../../others/Header'
import CreateTask from '../../others/CreateTask'
import AllTask from '../../others/AllTask'
import { getLocalStorage } from '../../utils/LocalStorage'

const AdminDashboard = () => {
   const {admin} =getLocalStorage();
  return (
    <div className='min-h-screen w-full bg-[#1C1C1C] text-white p-10'>
      <Header data={admin} />
      <CreateTask/>
      <AllTask/>
    </div>
  )
}

export default AdminDashboard
