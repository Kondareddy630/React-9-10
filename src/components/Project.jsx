
import axios from 'axios';
import React, { useEffect, useState } from 'react';

function Project() {

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [cartcount, setCartCount] = useState(0);

    let total=cart.reduce((total,p)=>p.price+total,0);

    // Load Categories
    function loadcategories() {

        axios.get("https://fakestoreapi.com/products/categories")
            .then((res) => {
                setCategories(["All", ...res.data]);
            })
            .catch((error) => console.log(error));

    }

    // Display Products
    function displayproducts(url) {

        axios.get(url)
            .then((res) => {
                setProducts(res.data);
            })
            .catch((error) => console.log(error));

    }

    // Change Category
    function changeCategory(e) {

        if (e.target.value === "All") {

            displayproducts("https://fakestoreapi.com/products");

        } else {

            displayproducts(
                `https://fakestoreapi.com/products/category/${e.target.value}`
            );

        }

    }

    // Add Product To Cart
   function addProduct(p) {

    setCart((cart)=>[...cart,p]);
    alert("Item is added!!");
    setCartCount((cartcount)=>cartcount+1);
}

function deleteProduct(pid){

    let filteredProdcts=cart.filter((p)=>p.id!==pid);
    setCart(filteredProdcts);
    setCartCount((cartcount)=>cartcount-1);

}

    // Load Data
    useEffect(() => {

        loadcategories();

        displayproducts("https://fakestoreapi.com/products");

    }, []);

    return (

        <div>

            {/* Header */}

            <header className='bg-danger text-white d-flex justify-content-between align-items-center px-5 py-2'>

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
                    <button className='btn btn-warning position-relative' data-bs-toggle="modal" data-bs-target="#hello">
                        CartCount - <span className='position-absolute badge bg-success rounded-circle translate-middle start-100 top-0'>{cartcount}</span>
                    </button>

                    <div className='modal' id="hello">
                        <div className='modal-dialog'>
                            <div className='modal-content'>

                                <div className='modal-header'>
                                    <h3 className='text-muted'>Your Shopping Items</h3>
                                    <button className='btn btn-close' data-bs-dismiss="modal"></button>
                                </div>


                                <div className='modal-body'>

                                    <table className='table table-bordered shadow'>

                                        <thead>
                                            <tr>
                                                <th>Id</th>
                                                <th>Name</th>
                                                <th>Preview</th>
                                                <th>Price</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {
                                                cart.map((p)=>
                                                    <tr>
                                                        <td>{p.id}</td>
                                                        <td>{p.title}</td>
                                                        <td>
                                                            <img src={p.image} width={50} height={50}/>
                                                        </td>

                                                        <td>
                                                            {p.price}
                                                        </td>

                                                        <td>
                                                            <button className='btn btn-danger' onClick={()=>deleteProduct(p.id)}>Delete</button>
                                                        </td>
                                                    </tr>
                                                )
                                            }

                                        </tbody>

                                        <tfoot>
                                            <td colSpan={4}>
                                                <h5>Total Price:{total}</h5>
                                            </td>
                                        </tfoot>

                                    </table>


                                </div>

                                


                            </div>
                        </div>

                    </div>


                </div>


            </header>

            {/* Main Content */}

            <main className='container-fluid mt-3'>

                <div className='row'>

                    {/* Category Section */}

                    <div className='col-3'>

                        <span className='fw-semibold fs-4'>
                            Select a Category
                        </span>

                        <div className='mt-2'>

                            <select
                                className='form-select'
                                onChange={changeCategory}
                            >

                                {
                                    categories.map((cat) =>
                                        <option key={cat} className='text-capitalize'>
                                            {cat}
                                        </option>
                                    )
                                }

                            </select>

                        </div>

                    </div>

                    {/* Products Section */}

                    <div className='col-9'>

                        <div className='row'>

                            {
                                products.map((p) =>

                                    <div className='col-3' key={p.id}>

                                        <div className='card shadow mt-2'>

                                            <img
                                                src={p.image}
                                                className='img-fluid p-2'
                                                style={{
                                                    height: "200px",
                                                    objectFit: "contain"
                                                }}
                                                alt={p.title}
                                            />

                                            <div className='card-header'>

                                                <h6 className='text-capitalize'>
                                                    {p.category}
                                                </h6>

                                            </div>

                                            <div className='card-body'>

                                                <p className='text-truncate'>
                                                    {p.title}
                                                </p>

                                                <h5>
                                                    ${p.price}
                                                </h5>

                                            </div>

                                            <div className='card-footer'>

                                                <button
                                                    className='btn btn-success w-100'
                                                    onClick={() => addProduct(p)}
                                                >
                                                    Add To Cart
                                                </button>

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

    );

}

export default Project;
