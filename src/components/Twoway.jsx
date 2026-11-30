import React, { useState } from 'react'

function Twoway() {


const[username,setUsername]=useState("hello");

function changeName(e){

    setUsername(e.target.value);
}

return (
<div className='container mt-5'>

<pre>
    {
        JSON.stringify(username)
    }
</pre>

<input type='text' placeholder='Enter Username' value={username} onChange={changeName}/>

<h2>{username}</h2>

</div>
)
}

export default Twoway;