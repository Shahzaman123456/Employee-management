import React from 'react'

const NewTask = ({data}) => {
  return (
     <div className='flex-shrink-0 h-full w-[300px] bg-red-600 p-5 rounded-xl '>
       <div className='flex justify-between items-center  rounded-xl'>
         <h3 className=' bg-red-500 font-bold px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
        <h4 className='text-base font-semibold'>{data.date}</h4>
       </div>
       <h2 className='mt-5 text-2xl font-semibold '>{data.title}</h2>
       <p className='text-sm mt-5 '>
        {data.description}
       </p>
       <div className='mt-4 flex justify-center items-center '>
        <button className='flex justify-center px-2 py-1 bg-blue-500 rounded-xl'>Accept Task</button>
       </div>
      </div>
  )
}

export default NewTask
