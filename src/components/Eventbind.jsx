import React, { useState } from 'react'

function Eventbind() {

    const[state,setState]=useState("hello");

    function sayHtml()
    {

        setState("Html stands for hypertext markup language");
    }

    function sayJs(msg){

        setState(msg);
    }

  return (
    <div className='container mt-5'>


       <h1>{state}</h1>

       <button className='btn btn-danger m-1' onClick={sayHtml}>Html</button>
       <button className='btn btn-success m-1' onClick={()=>setState("Cascading Style Sheet")}>Css</button>
       <button className='btn btn-warning m-1' onClick={()=>sayJs("Add the functionality to the webpage")}>Javascript</button>


    
    </div>
  )
}

export default Eventbind