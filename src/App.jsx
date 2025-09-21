import React from 'react';
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';
import Home from './pages/Home';         
import Projects from './pages/Projects'; 
import './styles/App.css';

// TODO: Import react router dom here

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
      <main className="main-content">
         <Routes>
           <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
         </Routes>
  
        {/* TODO: Add react router dom routes here */}
         
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;