import React from "react";

// TODO: Import LINK from react router dom components
import { Route, Routes, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { Github, Home } from "lucide-react";
import "../styles/Navbar.css";
import Projects from "../pages/Projects";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Github size={24} />
          <span>DevSphere</span>
        </Link>

        <ul className="navbar-menu">
          <li className="navbar-item">{/* TODO: Add the home route here */}
          <Link to="/">Home</Link>
    
          </li>
          <li className="navbar-item">
            {/* TODO: Add the projects route here */}
            <Link to="/Projects">Projects</Link>
            
          </li>
          <li className="navbar-item">
           <Link to="/Contact">Contact</Link> 
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
