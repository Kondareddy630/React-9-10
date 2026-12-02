import React, { useState } from 'react'

function Register() {


    const[user,setUser]=useState({
        username:"",
        password:"",
        email:"",
        gender:"",
        course:"",
        city:""
    });

    function handleUsername(e)
    {

        setUser({
           ...user,
            username:e.target.value 
        })

    };

    function handlePassword(e)
    {
        setUser({
            ...user,
            password:e.target.value
        })
    };

    function changeCourse(e)
    {

        setUser({
            ...user,
            course:e.target.value
        })

    }

    function handleSubmit(e)
    {
        e.preventDefault();
        console.log(user);
    }

  return (
    <div className='container mt-5'>

        <pre>
            {
                JSON.stringify(user)
            }
        </pre>


        <form className='border shadow p-4 w-50 m-auto rounded-1' onSubmit={handleSubmit}>

            <div>
                <h3 className='text-muted'>Register Here</h3>
            </div>

            <div className='mt-3'>
                <input type='text' placeholder='Username' className='form-control' value={user.username} onChange={handleUsername}/>
            </div>

            <div className='mt-3'>
            <input type='password' placeholder='Password' className='form-control' value={user.password} onChange={handlePassword}/>
            </div>


            <div className='mt-3'>
            <input type='email' placeholder="Email address" className='form-control' value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})}/>
            </div>


            <div className='mt-3'>
                <input type='radio' value="male" name="gender" checked={user.gender=="male"} onChange={(e)=>setUser({...user,gender:e.target.value})} /> <label>Male</label>
            </div>

            <div className='mt-3'>
                <input type='radio' value="female" name="gender" checked={user.gender=="female"} onChange={(e)=>setUser({...user,gender:e.target.value})} /> <label>Female</label>
            </div>

            <div className='mt-3'>
                <input type='radio' value="other" name="gender" checked={user.gender=="other"} onChange={(e)=>setUser({...user,gender:e.target.value})}/> <label>Other</label>
            </div>


            <div className='mt-3'>
                <input type='checkbox' value="java" checked={user.course=="java"} onChange={changeCourse}/>
                <label>Java</label>
            </div>

             <div className='mt-3'>
                <input type='checkbox' value="python" checked={user.course=="python"} onChange={changeCourse}/>
                <label>Python</label>
            </div>


            <div className='mt-3'>
                <input type='checkbox' value="ui" checked={user.course=="ui"} onChange={changeCourse}/>
                <label>Ui Tech</label>
            </div>


            <div>
                <select value={user.city} onChange={(e)=>setUser({...user,city:e.target.value})}>
                    <option>Choose City</option>
                    <option value="hyd">Hyd</option>
                    <option value="delhi">Delhi</option>
                    <option value="pune">Pune</option>
                </select>
            </div>


            <div>
                <input type='submit' class="btn btn-primary m-2"/>
            </div>

            

        </form>


    </div>
  )
}

export default Register