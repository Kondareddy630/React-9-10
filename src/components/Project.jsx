import axios from 'axios';
import React, { useEffect, useState, useSyncExternalStore } from 'react'

function Project() {

const[categories,setCategories]=useState([]);


function loadcategories()
{
    axios.get("https://fakestoreapi.com/products/categories")
    .then((res)=>setCategories(["All",...res.data]))
    .catch((error)=>console.log(error));
}



useEffect(()=>{

loadcategories();

},[]);


  return (
    <div>


    <header className='bg-danger text-white d-flex justify-content-between align-items-center px-5'>
        

        <div>
            <h2>My Shopping</h2>
        </div>

        <div>
            <span className='mx-1'>Home</span>
            <span className='mx-1'>Electronics</span>
            <span className='mx-1'>Jewelery</span>
            <span className='mx-1'>Men's Wear</span>
            <span className='mx-1'>Women's Wear</span>
        </div>

        <div>
            <button className='btn btn-warning'>CartCount</button>
        </div>

    </header>

<main className='container-fluid mt-2'>

    <div className='row'>

        <div className='col-2'>
            <span className='fw-semibold fs-4'>Select a Category</span>
            <div className='mt-2'>
                <select className='form-select'>
                    {
                        categories.map((cat)=><option className='text-capitalize'>{cat}</option>)
                    }
                </select>
            </div>
        </div>

         <div className='col-10'>
        </div>



    </div>
</main>



    </div>
  )
}

export default Project