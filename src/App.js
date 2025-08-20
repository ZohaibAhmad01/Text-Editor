import './App.css';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm'
function App() {
   return (
    <>
   <Navbar title="Text Editor" aboutText="About us" />
   <div className="container mb-3 ">
      <TextForm heading="Enter Text to Analyze"/>
   </div>
    </>
   );
}

export default App;
