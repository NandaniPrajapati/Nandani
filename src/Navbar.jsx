import React from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.css" ;
import "bootstrap/dist/js/bootstrap.bundle";

function Navbar(){
    return(
        <>
        
        <nav  style={{ width:'100%', marginTop:-473 , backgroundColor: '#0F0E47',position:'fixed',paddingLeft:150}}  class="navbar   navbar-expand-lg navbar-light ">
  <a class=" text-light navbar-brand" href="#"> <h3>  &lt; Nandani &gt; </h3></a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarNav">
    <ul class="navbar-nav">
      <li class="nav-item active">
        <a   style={{ fontSize:18,fontFamily:"sans-serif",paddingLeft:100}}class="nav-link text-light"  href="#">Home <span class="sr-only"></span></a>
      </li>
      <li class="nav-item">
        <a  style={{ fontSize:20,fontFamily:"sans-serif",paddingLeft:70}} class="nav-link text-light" href="#">About Me</a>
      </li>
      <li  style={{ fontSize:20,fontFamily:"sans-serif",paddingLeft:70}}class="nav-item">
        <a class="nav-link text-light" href="#">Skills</a>
      </li>
      <li class="nav-item">
        <a   style={{ fontSize:20,fontFamily:"sans-serif",paddingLeft:70}} class="nav-link disabled text-light" href="#">Projects</a>
      </li>

      <li class="nav-item">
      <button  style={{ fontSize:20,fontFamily:"sans-serif",marginLeft:70}} type="button" class="btn btn-light">Resume</button> </li>
    </ul>
  </div>
</nav></>
    );
}
export default Navbar;