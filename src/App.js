import './App.css';
import Alert  from './Components/Alerts';
import Navbar from './Components/Navbar';
import About from './Components/About'
import TextForm from './Components/TextForm';
import React, {useState} from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";



function App() {

   const [mode,setmode] =useState ('light');  //check Dark Mode//
   const [alert, setAlert] = useState(null)
   const showAlert =(message,type) =>{
      setAlert({
         msg : message,
         type: type
      })
      setTimeout(() => {
         setAlert(null)
      }, 1000);

   }
   const toggleMode =()=> {
      if (mode ==='light' ){
         setmode ('dark');
         document.body.style.backgroundColor = '#2a2b4e';
         showAlert("Dark Mode Has been Enabled" , "success");
      }
      else{
         setmode  ('light');
         document.body.style.backgroundColor = 'white';
         showAlert("Light  Mode Has been Enabled" , "success");
      }
   }
   return (
    <>
   {/* <Navbar title="Text Editor" aboutText="About us" /> */}
     <Router>
    <Navbar title="Text Editor" mode ={ mode} toggleMode={toggleMode} aboutText="About us"/>
    <Alert alert = {alert} />
   <div className="container mb-3 ">
     <Routes>
  <Route path="/about" element={<About />} />
  <Route 
    path="/"  
    element={
      <TextForm 
        showAlert={showAlert} 
        heading="Enter Text to Analyze" 
        mode={mode} 
      />
    } 
  />
</Routes>

   </div>
   </Router>
    </>
   );
}

export default App;
