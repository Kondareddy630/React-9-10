
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"
import Twoway from './components/Twoway.jsx'
import Myforms from './components/Myforms.jsx'
import Register from './components/Register.jsx'
import Register1 from './components/Register1.jsx'
import Myformik from './components/Myformik.jsx'
import FormwithYup from './components/FormwithYup.jsx'



createRoot(document.getElementById('root')).render(
  

    <FormwithYup></FormwithYup>
  
 
)


