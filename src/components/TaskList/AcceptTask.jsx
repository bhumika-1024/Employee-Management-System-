import React from 'react'
import { useContext} from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AcceptTask = ({ data, employeeId, taskIndex }) => {
  const [, , updateTask] = useContext(AuthContext)
   
  const markAsCompleted = () => {
    updateTask(employeeId, taskIndex, 'completed')
  }

  const markAsFailed = () => {
  updateTask(employeeId, taskIndex, 'failed')
  }


  return (
    <div className='h-full shrink-0 w-75 p-5 bg-red-400 rounded-xl '>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded '>{data.category}</h3>
            <h4 className='text-sm'>{data.taskDate}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
          <p className='text-sm mt-2'>
            {data.taskDescription}
          </p>
          <div className='flex justify-between mt-4'>
            <button onClick={markAsCompleted} className='bg-green-500 py-1 px-2 text-sm'>Mark as Completed </button>
            <button onClick={markAsFailed} className='bg-red-500 py-1 px-2 text-sm'>Mark as Failed</button>
          </div>
        </div>
  )
}

export default AcceptTask