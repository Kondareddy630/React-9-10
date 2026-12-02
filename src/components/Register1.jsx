
import React, { useState } from 'react'

function Register1() {

    const [user, setUser] = useState({
        username: "",
        password: "",
        email: "",
        gender: "",
        course: [],
        city: ""
    });


    // function handleData(e) {

    //     const { name, value, type, checked } = e.target;

    //     if (type === "checkbox") {

    //         setUser({
    //             ...user,
    //             course: checked
    //                 ? [...user.course, value]
    //                 : user.course.filter(item => item !== value)
    //         });

    //     }
    //     else {
    //         setUser({
    //             ...user,
    //             [name]: value
    //         });
    //     }
    // }


    function handleData(e)
    {

        if(e.target.type=="checkbox")
        {
           setUser({
     ...user,
     course:e.target.checked?[...user.course,e.target.value]:user.course.filter((c)=>c!==e.target.value)
        
           })


        }

        else{
            setUser({
                ...user,
                [e.target.name]:e.target.value
                
            })
        }

    }

    function handleSubmit(e)
    {

        e.preventDefault();
        console.log(user);
    }


    return (
        <div className='container mt-5'>

            <pre>{JSON.stringify(user, null, 2)}</pre>

            <form className='border shadow p-4 w-50 m-auto rounded-1'
                onSubmit={handleSubmit}>

                <h3 className='text-muted'>Register Here</h3>

                <div className='mt-3'>
                    <input type='text' name="username"
                        placeholder='Username'
                        className='form-control'
                        value={user.username}
                         onChange={handleData}/>
                </div>

                <div className='mt-3'>
                    <input type='password' name="password"
                        placeholder='Password'
                        className='form-control'
                        value={user.password}
                         onChange={handleData}/>
                </div>

                <div className='mt-3'>
                    <input type='email' name="email"
                        placeholder="Email address"
                        className='form-control'
                        value={user.email}
                        onChange={handleData} />
                </div>

                <div className='mt-3'>
                    <input type='radio' name="gender"
                        value="male"
                        checked={user.gender === "male"}
                        onChange={handleData} /> Male
                </div>

                <div className='mt-3'>
                    <input type='radio' name="gender"
                        value="female"
                        checked={user.gender === "female"}
                         onChange={handleData}/> Female
                </div>

                <div className='mt-3'>
                    <input type='radio' name="gender"
                        value="other"
                        checked={user.gender === "other"}
                        onChange={handleData} /> Other
                </div>

                <div className='mt-3'>
                    <input type='checkbox' name="course"
                        value="java"
                        checked={user.course.includes("java")}
                        onChange={handleData} /> Java
                </div>

                <div className='mt-3'>
                    <input type='checkbox' name="course"
                        value="python"
                        checked={user.course.includes("python")}
                         onChange={handleData}/> Python
                </div>

                <div className='mt-3'>
                    <input type='checkbox' name="course"
                        value="ui"
                        checked={user.course.includes("ui")}
                         onChange={handleData}/> UI Tech
                </div>

                <div className='mt-3'>
                    <select name="city"
                        className="form-select"
                        value={user.city}
                       onChange={handleData} >

                        <option value="">Choose City</option>
                        <option value="hyd">Hyd</option>
                        <option value="delhi">Delhi</option>
                        <option value="pune">Pune</option>

                    </select>
                </div>

                <div>
                    <input type='submit' className='btn btn-success m-2'/>
                </div>

            </form>
        </div>
    )
}

export default Register1;
