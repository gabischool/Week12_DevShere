import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Contect from './components/Contect';


// TODO: Import react router dom here
 import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import Footer from './components/Footer';
import './styles/App.css';
import Projects from './pages/Projects';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
         {/* TODO: Add react router dom routes here */}
        
        

         <Routes>
          
          <Route path='/' element={  <Home/>}/>
          <Route path='/Projects' element={ <Projects /> }/>
          <Route path="/Contect" element={ <Contect /> } />

         </Routes>
         
        </main>
        <Footer />
      </div>
     </Router>
  );
}

export default App;