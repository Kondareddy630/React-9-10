import React, { useEffect, useState } from 'react'

function Api() {


const[state,setState]=useState([]);


useEffect(()=>{

    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json()).then((products)=>setState(products))
    .catch((error)=>console.log(error))


},[]);

return (
<div className='container mt-5'>


<div className='row'>
    {
        state.map((p)=>

            <div className='col-lg-3'>

                <div className='card mt-3 shadow'>
                    <img src={p.image} style={{height:"200px"}}/>
                    <div className='card-body'>
                        <dt>Title</dt>
                        <dd className='text-truncate'>{p.title}</dd>

                        <dt>Price</dt>
                        <dd>&#8377;{p.price}</dd>

                        <dt>Rating</dt>
                        <dd className='badge bg-success'>{p.rating.rate}</dd>

                        <div className='mt-4'>
                            <button className='btn btn-primary w-100'>Login</button>
                        </div>
                    </div>
                </div>

            </div>

        )
    }

</div>



</div>
)
}

export default Api