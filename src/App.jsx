import React, { createContext, useState } from 'react'
import Parent from "./components/Parent"

export const mycontext=createContext();


function App() {

  const[emp,setEmp]=useState({
    empno:101,
    name:"hello",
    job:"manager",
    salary:5000
  });



  return (
    <div className='container mt-5'>App


<mycontext.Provider value={emp}>
    <Parent></Parent>
</mycontext.Provider>


    </div>
  )
}

export default App