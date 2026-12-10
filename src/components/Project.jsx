import axios from 'axios';
import React, { useEffect, useState, useSyncExternalStore } from 'react'

function Project() {

const[categories,setCategories]=useState([]);
const[products,setProducts]=useState([]);
const[category,setCategory]=useState("");
const[cart,setCart]=useState([]);
const[cartcount,setCartCount]=useState(0);



function loadcategories()
{
    axios.get("https://fakestoreapi.com/products/categories")
    .then((res)=>setCategories(["All",...res.data]))
    .catch((error)=>console.log(error));
}

function displayproducts(url){

    axios.get(url)
    .then((res)=>setProducts(res.data))
    .catch((error)=>console.log(error));

}


function changeCategory(e)
{

    if(e.target.value==="All")
    {

        displayproducts("https://fakestoreapi.com/products");

    }else{
        displayproducts(`https://fakestoreapi.com/products/category/${e.target.value}`);
    }

}

function addProduct(p)
{
    setCart(p);
    setCartCount(cart.length);

}

useEffect(()=>{

loadcategories();
displayproducts("https://fakestoreapi.com/products");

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
            <button className='btn btn-warning'>CartCount-{cartcount}</button>
        </div>

    </header>

<main className='container mt-2'>

   
    <div className='row'>

        <div className='col-3'>
            <span className='fw-semibold fs-4'>Select a Category</span>
            <div className='mt-2'>
                <select className='form-select' onChange={changeCategory}>
                    {
                        categories.map((cat)=><option className='text-capitalize'>{cat}</option>)
                    }
                </select>
            </div>
        </div>

         <div className='col-9'>

            <div className='row'>
                {
                    products.map((p)=>
                        <div className='col-3'>

                            <div className='card shadow mt-2'>
                                <img src={p.image} className='img-fluid' style={{height:"200px"}}/>
                                <div className='card-header'>
                                    <h6 className='text-capitalize'>{p.category}</h6>
                                </div>

                                <div className='card-footer'>
                                    <button className='btn btn-success w-100' onClick={()=>addProduct(p)}>Add To Cart</button>
                                </div>
                            </div>

                        </div>
                    )
                }

            </div>

      

        </div>



    </div>
</main>



    </div>
  )
}

export default Project