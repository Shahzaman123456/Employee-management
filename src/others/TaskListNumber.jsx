import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='grid grid-cols-2 gap-3 w-full md:grid-cols-4 md:gap-5 mt-4'>
        {/* 1 */}
        <div className='h-30 bg-red-500 p-3 rounded-xl md:h-30 md:p-4'>
          <h2 className='text-lg font-semibold md:text-2xl'> {data.taskCount.newTask} </h2>
          <h3 className='text-sm font-medium md:text-base'>New Task</h3>
        </div>
        {/* 2 */}
        <div className='h-30 bg-blue-500 p-3 rounded-xl md:h-30 md:p-4'>
          <h2 className='text-lg font-semibold md:text-2xl'>{data.taskCount.completed}</h2>
          <h3 className='text-xl font-medium md:text-base'>Completed Task</h3>
        </div>
        {/* 3 */}
        <div className='h-30 bg-emerald-500 p-3 rounded-xl md:h-30 md:p-4'>
          <h2 className='text-lg font-semibold md:text-2xl'>{data.taskCount.active}</h2>
          <h3 className='text-sm font-medium md:text-base'>Accepet Task</h3>
        </div>
        {/* 4 */}
        <div className='h-30 bg-green-500 p-3 rounded-xl md:h-30 md:p-4'>
          <h2 className='text-lg font-semibold md:text-2xl'>{data.taskCount.failed}</h2>
          <h3 className='text-sm font-medium md:text-base'>Fiald Task </h3>
        </div>
    </div>
  )
}

export default TaskListNumber