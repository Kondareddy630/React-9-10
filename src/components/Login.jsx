import React, { useState } from 'react'

function Login() {

    const[login,setLogin]=useState({
        username:"",
        password:""
    });

    function handleUsername(e){

        setLogin({
            ...login,
            username:e.target.value
        })

    }

    function handlePassword(e)
    {

        setLogin({
            ...login,
            password:e.target.value
        })

    }

    function handleSubmit(e)
    {

        e.preventDefault();
        console.log(login);

    }

  return (
    <div className='container mt-5'>


        <form className='border shadow w-50 mt-5 m-auto p-4 rounded-2' onSubmit={handleSubmit}>


            <div>
                <h3 className='text-secondary'>Login Here</h3>
            </div>

            <div className='mt-3'>
                <input type='text' placeholder='Username' className='form-control' onChange={handleUsername}/>
            </div>

             <div className='mt-3'>
                <input type='password' placeholder='Password' className='form-control' onChange={handlePassword}/>
            </div>

            <div className='mt-3'>
                <input type='submit' value="Login" className='btn  btn-success w-100'/>
            </div>
            
        </form>


    </div>
  )
}

export default Login