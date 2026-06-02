import React from 'react';
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// TODO: Import react router dom here
import Home from './pages/Home';
import Projects from './pages/Projects';
import Footer from './components/Footer';
import './styles/App.css';

function App() {
  return (
    <Router>
    <Navbar />
      <div className="app">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;