import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// TODO: Import react router dom here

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
          <Route path="/" element={<Home />} />
          <Route path="/Projects" element={<Projects />} />
         
         </Routes>
         
        </main>
        <Footer />
        <Navbar />
      </div>
    </Router>
  );
}

export default App;