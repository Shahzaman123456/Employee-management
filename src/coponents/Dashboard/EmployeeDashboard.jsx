import React from 'react'
import Header from '../../others/Header'
import TaskListNumber from '../../others/TaskListNumber'
import Tasklist from '../TaskList/Tasklist'

const EmployeeDashboard = ({data}) => {
  console.log({data})
  return (
    
    <div className='p-10 bg-[#1C1C1C] min-h-screen text-white flex flex-col'>
    
  <Header  data={data} />
  <TaskListNumber data={data}/>
  <div className='flex-1 flex items-end'>
    <Tasklist data={data} />
  </div>
</div>

  )
}

export default EmployeeDashboard
