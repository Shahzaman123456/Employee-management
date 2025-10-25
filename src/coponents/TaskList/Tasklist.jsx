import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailTask from './FailTask'

const Tasklist = ({data}) => {
  return (
    <div id='tasklist' className='w-full  mt-10 rounded-xl h-[55vh] py-5 flex justify-start items-center  gap-5 flex-nowrap overflow-x-auto ]'>
     {data.tasks.map((elem,idx)=>{
   if(elem.active){
    return  <AcceptTask key={idx}  data={elem} />
   }
   if(elem.newTask){
      return <NewTask key={idx} data={elem}/>
   }
   if(elem.completed){
    return <CompleteTask key={idx} data={elem} />
   }
   if(elem.failed){
    return <FailTask key={idx} data={elem} />
   }
     })}
</div>
    )
  }

export default Tasklist