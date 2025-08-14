import React from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.css" 
import "bootstrap/dist/js/bootstrap.bundle"
//import './App.css';
import s1 from "./img/s1.png";
import s2 from './img/s2.png';

function Projects() {
 
return(
  <>
 
<div className="row">
<h1>  Project Made by Me</h1>
  
  <div className="srow1">
  
  <hr></hr>
  <div className="project" >
  <img  className="pImg" src={s1} alt=" logo"/>
    <div className="layer"> 
      <h3> Quiz Application</h3>
      <p> hello </p>
      <a  style={{ fontSize:23}} href="#home"> github </a>
  
    </div>
    <h1>p1</h1>
      </div>
     
  <div className="project">
  <img  className="pImg" src={s2} alt=" logo"/>
 
      <div className="layer"> 
      <h3> Student management System</h3>
      <p> hello hellohellohellohellohellohellohellohellohellohellov </p>
     <a  style={{ fontSize:23}} href="#home"> github </a>
    </div>  
    <div style={{ color:'white'}}> <h2>hh</h2> </div>
  </div>
  
  <div className="project">
  <img  className="pImg" src={s1} alt=" logo"/>
 
  <div className="layer"> 
      <h3> E-Commerce Website</h3>
      <p> hello hellohellohellohellohellohellohellohellohellohellov </p>
      <a  style={{ fontSize:23}} href="#home"> github </a>
     </div>
    <hr></hr>
  
        </div>
  
  </div>

</div>
 

</>


);


  }
  //eslint-disable-next-line
  export default Projects;