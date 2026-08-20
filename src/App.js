import React  from "react";
import "./App.css";
import Header from "./Header";
import Contact from "./contact";
import SubscribeFooter from "./subscribefooter"
import Projects from "./projects";


function App(){
 
  return(
    <>
    <Header />
    <Projects/>
    <Contact/>
    <hr className="section-divider"/>
    <SubscribeFooter/>
    
    
    
    </>
  )

}






export default App;
