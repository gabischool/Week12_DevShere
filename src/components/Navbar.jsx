import React from 'react';

// TODO: Import LINK from react router dom components
import { Link, useLocation } from 'react-router-dom'

import { Github, Utensils } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Utensils size={24} />
          <span>DevSphere</span>
        </Link>

        <ul className="navbar-menu">
          <li className="navbar-item">
           {/* TODO: Add the home route here */}
           <Link to="/" className='nav-link'>Home</Link>
           
          </li>
          <li className="navbar-item">
            {/* TODO: Add the projects route here */}
            <Link to="/projects" className='nav-link'>Projects</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
