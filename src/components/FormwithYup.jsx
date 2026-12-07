import React from 'react'

import { useFormik } from 'formik'
import * as yup from "yup"






function FormwithYup() {


  const myformik=useFormik({

        initialValues:{

            username:"",
            password:"",
            email:"",
            gender:"",
            course:[],
            city:""

        },

        validationSchema:yup.object({

           username:yup.string().required("Please Enter Username").min(5,"Min 5 characters required").max(12,"Max 12 characters required"),

           password:yup.string().required("Enter password").matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}$/,"Password must contain minimum 8 characters, one uppercase, one lowercase and one number"),

           email:yup.string().required("Please Enter email").matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email"),
           gender:yup.string().required("Please select gender!!"),
           course:yup.array().required("Please select Course").min(1,"At least on course"),
           city:yup.string().required("Plase select city")





        }),

       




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

export default FormwithYup;