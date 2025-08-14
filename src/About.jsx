
import { useEffect, useState } from "react";
import React from "react";
import nn2 from "./img/nn2.jpeg";

const About = (props) => {
  
  
  const [data, update] = useState({
    header:'Education',row1: 'MASTER  IN COMPUTER APPLICATION', rc1: ' 2024-current'
   , row2: 'BACHELOR IN COMPUTER APPLICATION', rc2: ' 2021-2024', row3: 'INTERMEDIATE', rc3: '2020', row4: 'HIGHSCHOOL', rc4: '2018'
 })
 const updateData =()=> {
   update({ header:'Skills', row1: 'PROGRAMMING lANGUAGE',rc1:'java ,python, php ,c++', row2: 'FRAMEWORK',rc2:'react, Spring Boot ,Hibernate, Bootstrap', row3: 'TOOLS', rc3:' Netbean, STS ,Eclips', row4: 'BUILD TOOL'  ,rc4:'Maven'
 
 });
 console.log(" I am updateData");
 }

 


 const updateData1 =()=> {
   update({ 
     header:'Education',row1: 'MASTER  IN COMPUTER APPLICATION', rc1: ' 2024-current'
    , row2: 'BACHELOR IN COMPUTER APPLICATION', rc2: ' 2021-2024', row3: 'INTERMEDIATE', rc3: '2020', row4: 'HIGHSCHOOL', rc4: '2018'
  });
 console.log("i  am update data2")
 }

 const [ab, updates] = useState(0)
 function pp() {
   updates(ab + 1)
 }
 //eslint-disable-next-line
 function check(event) {

 }
 return (
   <div className="ab" style={{ backgroundColor: " #0F0E47",  color: "white" }}>
     <img className="aboutImg" src={nn2} alt="Myimg" />

     <div style={{ height: 620, backgroundColor: ' #0F0E47', filter: 'blur(10)',  }}>
       <a href="/A"><h4>
         {props.header}
       </h4></a>
       <div className=" abc" style={{ textAlign: "left", paddingRight:55, lineHeight: 1.8, fontSize:18,fontFamily:"sans-serif", border:'', paddingTop: 30, marginLeft: 600 }}><p>
         I am final year BCA student pursuing in Microtek College Of Management and
         Technology with keen interested in computer programming . <br></br>I have sharpen my
         skills in java and data structure and algorithm .
         I am constantly seeking opportunities to learn and grow in this field .In future ,
         I am keen to expand all my skillset and explore MERN Stack Development.
      </p>
        <ul>
          <li>
         I am always on the lookout for opportunities to
         </li>
        
         <li>
         I am always on the lookout for opportunities to
         </li>
         </ul>
 
          <p>
        I am always on the lookout for opportunities to
         learn from experienced professionals in this field.
         I have learn many Technology like  C , C++ ,HTML, CSS ,JAVA , SPRING BOOT
         HIBERNATE, WORDPRESS, JAVASCRIPT ,REACTJs
       </p>
         <div className="List">
           <ul> <li style={{ cursor: 'pointer' }}>  <h3>{data.header}</h3></li>
             </ul>
         </div>


       </div>


       <div className="eStyle" style={{border:''}} >
         <div>

         </div>
          <div style={{}}><p>{data.row1} <span style={{ paddingLeft: 40 }}> {data.rc1}</span></p></div>
         <div style={{ }}><p> {data.row2}  <span style={{ paddingLeft: 40 }}> {data.rc2}</span></p></div>
          <div style={{ }}><p>{data.row3}<span style={{ paddingLeft: 250 }}>{data.rc3}</span></p></div>
         <div style={{ }}><p> {data.row4} <span style={{ paddingLeft: 250 }}> {data.rc4}</span></p></div>
         </div>

         <div style={{ justifyContent: 'center', marginLeft: 130, marginTop: -40, display: 'flex', gap: 18 }}>
           <button onClick={()=>updateData()} style={{ cursor: 'pointer', backgroundColor: "#8686AC", color: "white" }} type="button" className="btn   rounded-pill">Skills</button>
           <button  onClick={()=>updateData1()} style={{ cursor: 'pointer', backgroundColor: "#8686AC", color: "white" }} type="button" className="btn   rounded-pill">Education</button>
         </div>
       
     </div>
   </div>
 );
}
export default About;