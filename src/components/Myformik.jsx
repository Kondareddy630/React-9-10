import React from 'react'

import { useFormik } from 'formik'


function validateForm(values){

    const errors={};
    //username
    if(!values.username){

        errors.username="Username is required!!"
    }
    else if(values.username.length<5)
    {
        errors.username="Min Five Characters required"
    }
    //password

    if(!values.password)
    {
        errors.password="Password is required!!"
    }
    else if(!(values.password.length>=5 &&  values.password.length<=12))
    {
        errors.password="Password length should be 5-12 characters!!"
    }

    //email


    if(!values.email)
    {
        errors.email="Email is required !!"
    }
    else if(values.email.indexOf("@")==-1)
    {
        errors.email="Invalid email address!!!"
    }

//gender

if(values.gender=="")
{
    errors.gender="Please select gender!!"
}

//course

if(values.course.length==0)
{
    errors.course="Choose Any One Course ..."
}


if(!values.city)
{
    errors.city="Please select city"
}


    return errors;

}

//city




function Myformik() {


  const myformik=useFormik({

        initialValues:{

            username:"",
            password:"",
            email:"",
            gender:"",
            course:[],
            city:""

        },

       validate:validateForm,


        onSubmit:(userdata)=>{
            console.log(userdata);

        }


    });




  return (
    <div>

        <pre>
            {
                JSON.stringify(myformik.values,null,20)
            }
        </pre>

        <form className='border w-50 shadow p-4 m-auto mt-5' onSubmit={myformik.handleSubmit}>


            <div className='mt-2'>
                <input type='text' placeholder='Username' name="username"  className='form-control' value={myformik.values.username} onChange={myformik.handleChange}/>
            </div>

            <div>
                <span className='text-danger'>{myformik.errors.username}</span>
            </div>

            <div className='mt-2'>
                <input type='password' placeholder='Password' name="password"  className='form-control' value={myformik.values.password} onChange={myformik.handleChange}/>
            </div>

             <div>
                <span className='text-danger'>{myformik.errors.password}</span>
            </div>

            <div className='mt-2'>
                <input type='email' placeholder='email' name="email"  className='form-control' value={myformik.values.email} onChange={myformik.handleChange}/>
            </div>


            <div>
                <span className='text-danger'>{myformik.errors.email}</span>
            </div>

            <div>
                {
                    ["male","female","other"].map((g)=>
                        <div className='form-check'>
                        <input type='radio' value={g} className='form-check-input' name="gender" checked={myformik.values.gender==g} onChange={myformik.handleChange}/>
                        <label className='form-check-label'>{g}</label>
                        </div>
                    )
                }
            </div>

              <div>
                <span className='text-danger'>{myformik.errors.gender}</span>
            </div>


            <div>
                {
                    ["java","react","python",".net"].map((course)=>
                        <div type="form-check">
                            <input type="checkbox" name="course" value={course} className='form-check-input' checked={myformik.values.course.includes(course)} onChange={myformik.handleChange}/>
                            <label className='form-check-label ms-1'>{course}</label>
                        </div>
                    
                    )
                }
            </div>


             <div>
                <span className='text-danger'>{myformik.errors.course}</span>
            </div>


            <div className='mt-2'>
                <select className='form-select' name="city" value={myformik.values.city} onChange={myformik.handleChange}>
                    <option>Hyd</option>
                    <option>Pune</option>
                    <option>Delhi</option>
                </select>
            </div>

            <div>
              <span className='text-danger'>{myformik.errors.city}</span>
            </div>

            <div className='mt-2'>
                <input type='submit' value="Register" className='btn btn-success'/>
            </div>




        </form>



    </div>
  )
}

export default Myformik