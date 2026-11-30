import React, { createContext ,useState } from 'react'
import Parent from "./components/Parent"
import Hello from './components/Hello';
import Emp from './Emp';



// export const mycontext=createContext();


function App() {

  const[emp,setEmp]=useState({
    empno:101,
    name:"hello",
    job:"manager",
    salary:5000
  });

  // const[message,setMessage]=useState("");

  // function receiveData(msg)
  // {

  //   setMessage(msg);

  // }


  return (
    <div className='container mt-5'>


{/* <mycontext.Provider value={emp}>
    <Parent></Parent>
</mycontext.Provider> */}

{/* <Hello>
  <h2>Java Full Stack</h2>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam tempore obcaecati, eos maxime beatae, delectus, praesentium enim recusandae ipsa dignissimos voluptatum quam accusantium esse similique magnam alias officiis odit distinctio?</p>
</Hello> */}

{/* <Emp sendmydata={receiveData}></Emp> */}





    </div>
  )
}

export default App