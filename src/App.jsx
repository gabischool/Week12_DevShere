import React from 'react';
import Navbar from './components/Navbar';

// TODO: Import react router dom here

import Footer from './components/Footer';
import './styles/App.css';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
     <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
         {/* TODO: Add react router dom routes here */}
        
         <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/Projects" element={<Projects />} />
            <Route path='/Contact' element={<Contact />} /> 
         </Routes>
         
        </main>
        <Footer />
      </div>
      </Router>
  );
}

export default App;