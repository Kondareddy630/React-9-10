import React, { useState } from 'react'

function Mystyle() {

const[state,setState]=useState({color:"blue",backgroundColor:"lightblue",padding:"10px",textAlign:"center",boxShadow:"2px 2px 2px black"});

    
  return (
    <div className='container mt-5'>
      hello

    <h1 style={{color:"red",textAlign:"center",backgroundColor:"pink",padding:"10px",boxShadow:"4px 4px 4px black",borderRadius:"10px"}}>Java Full Stack</h1>


    <h1 style={state}>Python Full Stack</h1>

    <h1 style={state}>Ui Technologies</h1>

    <p className="hello">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet, minima! Tempora earum cum magni, numquam nulla quo voluptatum atque amet ea mollitia dolorum ab in eius. Molestiae, similique? Quia placeat error eum minima temporibus, pariatur molestias porro illum a eius impedit laudantium atque qui libero. Non vitae ea eos quisquam.</p>


    </div>
  )
}

export default Mystyle