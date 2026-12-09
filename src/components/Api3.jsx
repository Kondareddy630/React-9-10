import React, { useEffect, useState } from 'react'
import axios from "axios"

function Api3() {

const[state,setState]=useState([]);


useEffect(()=>{

axios.get("https://fakestoreapi.com/products")
.then((response)=>setState(response.data))
.catch((error)=>console.log(error))


     
},[])



  return (
    <div className='container mt-3'>


 <div>
    {
        state.map((p)=>

            <div className='row mt-2 border shadow align-items-center'>

                <div className='col-3'>
                    <img src={p.image} className='img-fluid'style={{height:"180px"}}/>
                </div>

                 <div className='col-6'>
                    <dt>{p.title}</dt>
                    <span className='badge bg-success'>{p.rating.rate}</span>
                   
                    <dt>Desc</dt>
                    <dd>{p.description.slice(0,100)}</dd>
                </div>

                 <div className='col-3'>
                     <dt>Price</dt>
                    <dd>&#8377;{p.price}</dd>

                </div>

            </div>
        
        )
    }
 </div>
        


    </div>
  )
}

export default Api3