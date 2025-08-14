import React from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.css" 
import "../node_modules/bootstrap/dist/js/bootstrap.bundle"



function Contact(){


    return(
        <>
       
         
        
        <div  className="contact" style={{  }}>
        <h1>Contact Us</h1> 
        
        <div  className="contact" style={{ display:'flex' ,justifyContent:'center' , paddingTop:50 }}>
        
        <div style={{ width: 200 , marginRight:20}}>
        
        <button className="bt btn-dir"> <i class="bi bi-geo-alt"></i></button>
        
        <button className="bt btn-dir"> <i class="bi bi-telephone"></i>  </button>

        <button className="bt btn-dir "><i class="bi bi-envelope-at"></i>  </button>

        </div>

       
<form style={{width:500 ,alignItems:'center'}}>
  
  <div  className="form-outline mb-4">
    <input type="text" id="form4Example1" className="form-control" />
    <label className="form-label" htmlFor="form4Example1">Name</label>
  </div>

  
  <div  className="form-outline mb-4">
    <input type="email" id="form4Example2" className="form-control" />
    <label className="form-label" htmlFor="form4Example2">Email address</label>
  </div>


  <div  className="form-outline mb-4">
    <textarea className="form-control" id="form4Example3" rows="4"></textarea>
    <label className="form-label" htmlFor="form4Example3">Message</label>
  </div>


  <div className="form-check d-flex justify-content-center mb-4">
    <input
     className="form-check-input me-2"
      type="checkbox"
      value=""
      id="form4Example4"
      
    />
  
    <label className="form-check-label" htmlFor="form4Example4">
      Send me a copy of this message
    </label>
  </div>

 
  <button type="button" style={{ marginLeft:200}} className="bt btn-dir mb-5">Send</button>
</form>

          </div>
       
          </div>
          </>
       
    );
 }
 export default Contact;