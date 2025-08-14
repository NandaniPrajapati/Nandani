import React from "react";
//import bgImage from './video/Workout.mp4';
import "../node_modules/bootstrap/dist/css/bootstrap.css" 
import "../node_modules/bootstrap/dist/js/bootstrap.bundle"
import './HeaderCSS.css'
import Navbar from "./Navbar";
import nn from "./img/nn.jpeg";
function Header(){

    return(
        <>
       
<div>
  
</div>

          <div  className="anime" style={{}} >
          
           <div className="wrapper" >
        <div className="static-txt">
      
          <div><p> 👋 Hii I'm</p></div>
          <div><h1> Nandani </h1>  </div>
       
        </div> 
        <ul className="dynamic-txt">
           <li> <span>Full Stack Web Developer<span></span> <span></span><span></span> </span></li>
          <li> <span>Full Stack Java Developer</span></li>
         
        </ul>
         
          </div>
          <div style={{  width:460, height:120,paddingTop:70,wordSpacing:1, textAlign:'left',fontSize:18,fontFamily:"sans-serif", marginLeft:180, color:'white'}}>
          <p> I am passionate  Full-Stack JAVA Developer with strong background in <b> Java</b>. Passionate about writing clean code and committed to producing the best possible work.
           </p>
          </div>
               
         

          <div style={{ marginLeft:-620 ,position: '', marginTop:60}}> 
          <button  style={{  backgroundColor:"#ff004f", color:"white" }}  type="button" className="btn   rounded-pill">download Rsume</button>
          </div>
          
 <div className="box">
 
 <div>1</div>
 <div>2</div>
 <div>3</div>
 <div>4</div>
 <div>5</div>
 <div>6</div>
 <div>7</div>
 <div>8</div>
 <div>9</div>
 <div>9</div>
 <div>9</div>

 </div>
        </div>
        <div className="mainImg">
        <img  className="nImg" src={nn} alt=" logo"/>
       </div>
          </>
    );
 }
 export default Header;