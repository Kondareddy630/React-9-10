import React, { useEffect, useState } from 'react'

function Api2() {


const[users,setUsers]=useState([]);

useEffect(()=>{

    fetch("https://jsonplaceholder.typicode.com/users")
    .then((res)=>res.json())
    .then((myusers)=>setUsers(myusers))
    .catch((error)=>console.log(error));

},[])


  return (
    <div className='container'>

        <h2>List of Users</h2>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque soluta sequi id expedita hic dolorem ullam accusantium, explicabo nesciunt optio unde maiores aperiam reiciendis consequuntur minus dolores blanditiis. Minus quis excepturi labore, deleniti quo dolorem perferendis ad numquam illum eveniet?</p>

        <table className='table table-bordered shadow table-striped mt-5'>

            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Zipcode</th>
                </tr>
            </thead>

            <tbody>
                {
                    users.map((u)=>
                        <tr>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.address.city}</td>
                            <td>{u.address.zipcode}</td>
                        </tr>
                    )
                }

            </tbody>

        </table>


    </div>
  )
}

export default Api2