import React from 'react'

const FailTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] bg-green-600 p-5 rounded-xl '>
       <div className='flex justify-between items-center  rounded-xl'>
         <h3 className=' bg-red-500 font-bold px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
        <h4 className='text-base font-semibold'>{data.date}</h4>
       </div>
       <h2 className='mt-5 text-2xl font-semibold '>{data.title}</h2>
       <p className='text-sm mt-5 '>
        {data.description}
       </p>
       <div className='mt-2 flex justify-center '>
        <button className='px-3 py-2 bg-teal-500 rounded-xl font-medium hover:bg-teal-700 hover:cursor-pointer'>Failed Task</button>
       </div>
      </div>
  )
}

export default FailTask
