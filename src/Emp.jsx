import React, { useState } from 'react'

function Emp(props) {

const[message,setMessage]=useState("Hello students");


function sendDataToParent()
{

    props.sendmydata(message);

}

  return (
    <div>Emp
        
        <h1>{message}</h1>

        <button className='btn btn-danger' onClick={sendDataToParent}>Send</button>
    </div>
  )
}

export default Emp