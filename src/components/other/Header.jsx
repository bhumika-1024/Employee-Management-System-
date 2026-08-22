import React from 'react'

const Header = (props) => {

  const logOutUser = () =>{
      localStorage.removeItem('loggedInUser')
      props.changeUser('')
  }

  return (
    <div className=' text-white flex items-end justify-between'>
        <h1 className='text-2xl font-medium'>Hello <br />  <span className='text-3xl font-semibold'>{props.data ?.firstName || 'Admin'}👋</span> </h1>
        <button onClick={logOutUser} className='bg-red-500 text-lg text-white px-5 py-2 rounded-md'>Log out</button>
    </div>
  )
}

export default Header