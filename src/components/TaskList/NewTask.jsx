import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const NewTask = ({data, employeeId, taskIndex}) => {
  
  const [, , updateTask] = useContext(AuthContext)
  const acceptTask = () => {
    updateTask(employeeId, taskIndex, 'active')
  }

  return (
    <div className='h-full shrink-0 w-75 p-5 bg-yellow-400 rounded-xl '>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded '>{data.category}</h3>
            <h4 className='text-sm'>{data.taskDate}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
          <p className='text-sm mt-2'>
            {data.taskDescription}
          </p>
          <div className='mt-4'>
                <button onClick={acceptTask} className='bg-green-500 py-1 px-2 text-sm'>Accept Task</button>
          </div>
        </div>
  )
}

export default NewTask