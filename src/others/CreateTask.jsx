import React, { useState } from 'react'

const CreateTask = () => {
 const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [taskAssign, setTaskAssign] = useState('')
  const [taskCategory, setTaskCategory] = useState('')

  const [task, setTask] = useState({})
  
  const submitHandler = (e) => {
    e.preventDefault();

    setTask({
      taskTitle,
      taskDescription,
      taskDate,
      taskAssign,
      taskCategory,
      active: false,
      newTask: true,
      failed: true,
      completed: false
    });

    console.log(task);
  }
  return (
   <div className='mt-10'>
        <form
        onSubmit={(e)=>{
          submithandler(e)
        }}
        className='flex flex-col md:flex-row gap-10 bg-[#2A2A2A] p-8 rounded-xl shadow-lg'>

          {/* Left Section */}
          <div className='flex flex-col gap-5 w-full md:w-1/2'>

            <div>
              <h3 className='text-lg font-semibold mb-2'>Task Title</h3>
              <input
              value={taskTitle}
              onChange={(e)=>{settaskTitle(e.target.value)}}
                type="text"
                placeholder='Make a UI Design'
                className='w-full p-2 rounded-md bg-[#3A3A3A] border border-gray-600 focus:outline-none focus:border-blue-500'
              />
            </div>

            <div>
              <h3 className='text-lg font-semibold mb-2'>Date</h3>
              <input
               value={taskDate}
              onChange={(e)=>{settaskDate(e.target.value)}}
                type="date"
                className='w-full p-2 rounded-md bg-[#3A3A3A] border border-gray-600 focus:outline-none focus:border-blue-500'
              />
            </div>

            <div>
              <h3 className='text-lg font-semibold mb-2'>Assign To</h3>
              <input
               value={taskAssign}
              onChange={(e)=>{settaskAssign(e.target.value)}}
                type="text"
                placeholder='Enter Employee Name'
                className='w-full p-2 rounded-md bg-[#3A3A3A] border border-gray-600 focus:outline-none focus:border-blue-500'
              />
            </div>

            <div>
              <h3 className='text-lg font-semibold mb-2'>Category</h3>
              <input
               value={taskCategory}
              onChange={(e)=>{settaskCategeroy(e.target.value)}}
                type="text"
                placeholder='Enter Category'
                className='w-full p-2 rounded-md bg-[#3A3A3A] border border-gray-600 focus:outline-none focus:border-blue-500'
              />
            </div>

          </div>

          {/* Right Section */}
          <div className='flex flex-col justify-between w-full md:w-1/2'>
            <div>
              <h3 className='text-lg font-semibold mb-2'>Description</h3>
              <textarea
               value={taskDescription}
              onChange={(e)=>{settaskDescription(e.target.value)}}
                placeholder='Task Description'
                rows='5'
                className='w-full p-3 rounded-md bg-[#3A3A3A] border border-gray-600 resize-none focus:outline-none focus:border-blue-500'
              ></textarea>
            </div>

            <div className='flex justify-end mt-5 md:mt-0'>
              <button
                type='submit'
                className='px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-all'
              >
                Create Task
              </button>
            </div>
          </div>

        </form>
      </div>
  )
}

export default CreateTask
