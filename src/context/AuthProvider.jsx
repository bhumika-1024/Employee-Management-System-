import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
    const [userData, setUserData] = useState(null)
    useEffect(() => {
      const existingEmployees = localStorage.getItem('employees')

      if (!existingEmployees) {
          setLocalStorage()
      }

    const { employees } = getLocalStorage()
    setUserData(employees)
}, [])
    
const updateTask = (employeeId, taskIndex, newStatus) => {

  setUserData((prevData) => {

    const updatedData = prevData.map((employee) => {

      if (employee.id !== employeeId) {
        return employee
      }

      const oldTask = employee.tasks[taskIndex]

      const updatedTasks = employee.tasks.map((task, index) => {

        if (index !== taskIndex) {
          return task
        }

        return {
          ...task,
          active: newStatus === 'active',
          newTask: newStatus === 'newTask',
          completed: newStatus === 'completed',
          failed: newStatus === 'failed'
        }
      })

      const updatedTaskCount = {
        ...employee.taskCount,

        newTask:
          employee.taskCount.newTask -
          (oldTask.newTask ? 1 : 0) +
          (newStatus === 'newTask' ? 1 : 0),

        active:
          employee.taskCount.active -
          (oldTask.active ? 1 : 0) +
          (newStatus === 'active' ? 1 : 0),

        completed:
          employee.taskCount.completed -
          (oldTask.completed ? 1 : 0) +
          (newStatus === 'completed' ? 1 : 0),

        failed:
          employee.taskCount.failed -
          (oldTask.failed ? 1 : 0) +
          (newStatus === 'failed' ? 1 : 0)
      }

      return {
        ...employee,
        tasks: updatedTasks,
        taskCount: updatedTaskCount
      }
    })

    localStorage.setItem(
      'employees',
      JSON.stringify(updatedData)
    )

    return updatedData
  })
}



  return (
    <div>
            <AuthContext.Provider value={[userData, setUserData, updateTask]}>
                {children}
            </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider