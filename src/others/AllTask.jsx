import React, { useContext } from 'react'
import  { AuthContext } from '../context/ContextProvider'

const AllTask = () => {
    const authData=useContext(AuthContext)
    console.log(authData.employees);
  return (
   <>
  <div className="bg-[#2A2A2A] px-2 sm:px-6">
    {/* Header Row */}
    <div className="bg-red-600 py-3 px-4 flex flex-wrap sm:flex-nowrap justify-between rounded-xl mb-5 mt-10 text-center">
      <h2 className="w-1/2 sm:w-1/5 text-white">Employee Name</h2>
      <h3 className="w-1/2 sm:w-1/5 text-white">New Task</h3>
      <h5 className="w-1/2 sm:w-1/5 text-white mt-2 sm:mt-0">Active Task</h5>
      <h5 className="w-1/2 sm:w-1/5 text-white mt-2 sm:mt-0">Completed Task</h5>
      <h5 className="w-1/2 sm:w-1/5 text-white mt-2 sm:mt-0">Failed Task</h5>
    </div>

    {/* Employee Rows */}
    <div className="h-[80%]">
      <div
        id="tasklist"
        className="bg-[#2A2A2A] p-3 sm:p-5 rounded-xl mt-5 max-h-80 overflow-auto"
      >
        {authData.employees.map((data) => (
          <div
            key={data.id}
            className="bg-[#1C1C1C] py-3 px-4 flex flex-wrap sm:flex-nowrap justify-between text-center rounded-xl mb-5 border-emerald-600 border-2"
          >
            <h2 className="w-1/2 sm:w-1/5 text-white">{data.name}</h2>
            <h3 className="w-1/2 sm:w-1/5 text-blue-500">
              {data.taskCount.newTask}
            </h3>
            <h5 className="w-1/2 sm:w-1/5 text-yellow-200 mt-2 sm:mt-0">
              {data.taskCount.active}
            </h5>
            <h5 className="w-1/2 sm:w-1/5 text-white mt-2 sm:mt-0">
              {data.taskCount.completed}
            </h5>
            <h5 className="w-1/2 sm:w-1/5 text-blue-500 mt-2 sm:mt-0">
              {data.taskCount.failed}
            </h5>
          </div>
        ))}
      </div>
    </div>
  </div>
</>
        
  )

}

export default AllTask
