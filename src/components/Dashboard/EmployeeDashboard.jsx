import React, { useContext } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = (props) => {
   const [userData] = useContext(AuthContext)

    const employee = userData?.find(
      (elem) => elem.id === props.data.id
    )

    if(!employee){
      return null
    }

  return (
    <div className=' text-white p-10 bg-[#1C1C1C] h-screen'>
            <Header changeUser={props.changeUser}  data={employee}/>
            <TaskListNumbers data={employee}/>
            <TaskList data={employee}/>
    </div>
  )
}

export default EmployeeDashboard