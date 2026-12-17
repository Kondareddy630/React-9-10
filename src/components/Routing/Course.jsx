import React from 'react'
import { Link, Outlet } from 'react-router-dom'


function Course() {


  return (
    <div>


  
        

        <div className='row'>

          <div className='col-2'>
            <Link to="java" className='btn btn-danger mt-1'>Java Full Stack</Link>
            <Link to="python" className='btn btn-success mt-1'>Python Full Stack</Link>
            <Link to="react" className='btn btn-primary mt-1'>React Full Stack</Link>
          </div>

          <div className='col-10'>

                <Outlet></Outlet>

            

          </div>


          
        </div>


    </div>
  )
}

export default Course