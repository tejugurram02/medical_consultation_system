// components/Navbar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import '../styles/Navbar.css';

const Navbar = ({ isLoggedIn, onLogout }) => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const toggleServicesDropdown = () => {
    setIsServicesOpen(!isServicesOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>HealthCare Connect</h2>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <div className="dropdown" onMouseEnter={toggleServicesDropdown} onMouseLeave={toggleServicesDropdown}>
          <Link to="/services" className="dropbtn">Services</Link>
          {isServicesOpen && (
            <div className="dropdown-content">
              <Link to="/services/primary-care">Primary Care</Link>
              <Link to="/services/specialist-care">Specialist Care</Link>
              <Link to="/services/emergency-care">Emergency Care</Link>
            </div>
          )}
        </div>
        <Link to="/contact">Contact</Link>
        
        {isLoggedIn ? (
          <>
            <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
            <button onClick={onLogout} className="btn btn-secondary">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary">Login</Link>
            <Link to="/signup" className="btn btn-secondary">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;