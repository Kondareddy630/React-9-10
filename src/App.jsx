import { BrowserRouter,Routes,Route,Link } from "react-router-dom"
import Home from "./components/Routing/Home"
import About from "./components/Routing/About"
import Course from "./components/Routing/Course"
import Contact from "./components/Routing/Contact"

function App() {




  return (
    <div className='container mt-5'>


  <BrowserRouter>


<nav className="bg-danger text-white p-4 ">

  <a href="/" className="text-white text-decoration-none mx-2">Home</a>
  <a href="/about" className="text-white text-decoration-none mx-2">About</a>
  <a href="/course" className="text-white text-decoration-none mx-2">Course</a>
  <a href="/contact" className="text-white text-decoration-none mx-2">Contact</a>

</nav>

    <Routes>

      <Route path="/" element={<Home></Home>}/>
      <Route path="/about" element={<About></About>}/>
      <Route path="/course" element={<Course></Course>}/>
      <Route path="/contact" element={<Contact></Contact>}/>
      <Route path="*" element={<h3 className="text-danger">Page Not Found</h3>}/>

    </Routes>

  </BrowserRouter>
    


    </div>
  )
}

export default App