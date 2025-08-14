import React from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.css" 
import "../node_modules/bootstrap/dist/js/bootstrap.bundle"
import './App.css'
import Header from './Header'
import Projects from "./Projects";
import About from "./About";
import Contact from "./Contact";
import Navbar from "./Navbar";
import s1 from "./img/s1.png";
function App() {
 

  return (
    <>
 
   <div className="bgColor">
  
    <div   className='App'>
    
    <Header/>
    <Navbar/>
    </div>

    <div   className='App'>
               <About  header="About Me"  color="white" />
        </div>
    <div   className='App'>
    <Projects/>
    </div>
    
    <div   className='App'>
    <Contact/>
   
    </div>

   
     </div>
     </>
  )
}

export default App
