import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler=(e) =>{
        e.preventDefault ();  
        handleLogin(email, password)
        setEmail('');
        setPassword('')         
    }
  return (
    <div className=' text-white flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 p-20 rounded-xl'>
            <form
            onSubmit={(e)=>{
                submitHandler(e)
            }}
             className='flex flex-col items-center justify-center'> 
                
                <input
                value={email}
                onChange={(e)=>{
                    setEmail (e.target.value);
                }}
                required 
                className='placeholder:text-gray-400 outline-none bg-transparent border-2 text-xl py-3 px-5 border-emerald-600 rounded-full' 
                type="email" 
                placeholder='Enter your email' 
                />

                <input 
                value={password}
                onChange={(e)=>{
                    setPassword (e.target.value);
                }}
                required
                className='mt-3 placeholder:text-gray-400 outline-none bg-transparent border-2 text-xl py-3 px-5 border-emerald-600 rounded-full' 
                type="password" 
                placeholder='Enter password' 
                />

                <button 
                className='mt-5 outline-none border-none placeholder:text-white text-xl py-3 text-white px-5 bg-emerald-600 rounded-full'>
                    Login
                </button>

            </form>
        </div>
    </div>
  )
}

export default Login