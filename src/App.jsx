import { BrowserRouter,Routes,Route,Link,NavLink } from "react-router-dom"
import Home from "./components/Routing/Home"
import About from "./components/Routing/About"
import Course from "./components/Routing/Course"
import Contact from "./components/Routing/Contact"
import Java from "./components/Routing/Java"
import Python from "./components/Routing/Python"
import React1 from "./components/Routing/React1"
import Coursedata from "./components/Routing/Coursedata"

function App() {




  return (
    <div className='container mt-5'>


  <BrowserRouter>


<nav className="bg-danger text-white p-4 ">

  <NavLink to="/" className=" text-decoration-none mx-2" style={({isActive})=>({
    color:isActive?"gold":"white",
    border:isActive?"1px solid white":"none",
    borderRadius:isActive?"5px":"none",
    padding:isActive?"10px":"0px"

  })}>Home</NavLink>


  <NavLink to="/about" className=" text-decoration-none mx-2"  style={({isActive})=>({

    color:isActive?"gold":"white",
    border:isActive?"1px solid white":"none",
    borderRadius:isActive?"5px":"none",
    padding:isActive?"10px":"0px"

  })}>About</NavLink>

  <Link to="/course" className="text-white text-decoration-none mx-2">Course</Link>
  <Link to="/contact" className="text-white text-decoration-none mx-2">Contact</Link>

</nav>


    <Routes>

      <Route path="/" element={<Home></Home>}></Route>

      <Route path="/about" element={<About></About>}></Route>

      <Route path="/course" element={<Course></Course>}>
        <Route index element={<Coursedata></Coursedata>}></Route>
        <Route path="java" element={<Java></Java>}></Route>
        <Route path="python" element={<Python></Python>}></Route>
        <Route path="react" element={<React1></React1>}></Route>
      
      </Route>

      <Route path="/contact" element={<Contact></Contact>}></Route>

      <Route path="*" element={<h3 className="text-danger">Page Not Found</h3>}></Route>

    </Routes>

  </BrowserRouter>
    


    </div>
  )
}

export default App